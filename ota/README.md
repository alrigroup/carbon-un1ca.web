# OTA Manifest Endpoint & Auto-Sync (`un1ca-carbon.alri.dev/ota/dm1q.json`)

Because `carbon-un1ca-web` is a compiled **ARWE** SPA (`build/main.arweb` served via ARWS on `127.0.0.1:9500`), OTA manifests should be served **outside** the compiled bundle and synced automatically from GitHub — **zero site redeploy required**.

## Recommended Architecture for This Stack (Hybrid Option B)
- **Why not Option A alone?** `config.arwe` compiles `web/dist/` into `build/main.arweb`. Relying solely on `web/public/ota/dm1q.json` would force rebuilding and redeploying the site bundle on every OTA update.
- **Best fit:** **Option B adapted to ARWE/ARWS** — keep `web/public/ota/dm1q.json` as a local/preview snapshot, and serve `/ota/dm1q.json` in production directly from an external static folder (`/opt/alrios/ota/dm1q.json`) kept up to date by `ota/sync_ota.mjs` every 5 minutes (or proxy `/ota/dm1q.json` via a Cloudflare Worker if Cloudflare fronts the domain).
  - Supports either GitHub Releases assets (`releases/latest/download/dm1q.json`, default) or a raw GitHub file (`OTA_SOURCE_URL=https://raw.githubusercontent.com/alrigroup/un1ca-carbon/main/ota/{device}.json`).
- **Private signing keys never live on the server** — only public metadata JSON is served.

## HTTP Contract (`OtaManifestClient.java`)
- **URL:** `https://un1ca-carbon.alri.dev/ota/dm1q.json`
- **Status:** `HTTP 200`
- **Headers:**
  - `Content-Type: application/json; charset=utf-8`
  - `Cache-Control: public, max-age=60` (or `no-cache`)
- **Access:** Public direct GET without login, JS challenge, or CAPTCHA.
  - If behind **Cloudflare**, add a WAF Skip / Custom Rule for path `/ota/*` so `User-Agent: UN1CA-Carbon-OTA/1.3` is never challenged.

## JSON Schema Expected by `OtaManifestClient.java`
```json
{
  "response": [
    {
      "version": "UN1CA Carbon IX 1.3 (GZL3)",
      "datetime": 0,
      "device": "dm1q",
      "filename": "UN1CA_Carbon_IX_1.3_dm1q_GZL3.zip",
      "id": "un1ca-carbon-ix-1.3-dm1q-gzl3",
      "incremental": false,
      "source_version": "",
      "source_datetime": 0,
      "patch": "2026-12-05",
      "sha256": "PREENCHER_NO_LANCAMENTO",
      "size": 0,
      "urls": [
        "PREENCHER_URL_PRINCIPAL",
        "PREENCHER_ESPELHO_OPCIONAL"
      ],
      "changelog": "• Correção HDR10/HDR10+ (playback e gravação 60fps).\n• Novo sistema UN1CA Carbon OTA (One UI × Carbon).\n• Áudio S25U (Ronan) + ViPER4Android-RE + Smooth Zoom + Dressroom.\n• TWRP Carbon modded embutido."
    }
  ]
}
```
- `datetime`: exact integer value of `ro.unica.timestamp` in the build (the ROM only offers an update when `datetime > ro.unica.timestamp`).
- `urls`: ordered list of mirrors; if the primary URL fails or hits Google Drive quota, the updater automatically tries the next mirror.
- **Delta OTAs:** add another entry to `response` with `"incremental": true`, `"source_datetime": <base_timestamp>`, and `"source_version": "<base_version>"`. The client prefers a matching delta and automatically falls back to the full package otherwise.

## Manual Sync Test
```bash
# Default: GitHub Releases latest asset
OTA_OUT_DIR=/opt/alrios/ota OTA_DEVICES=dm1q node ota/sync_ota.mjs

# Or override to fetch from raw GitHub in the ROM repo
OTA_SOURCE_URL=https://raw.githubusercontent.com/alrigroup/un1ca-carbon/main/ota/{device}.json \
  OTA_OUT_DIR=/opt/alrios/ota OTA_DEVICES=dm1q node ota/sync_ota.mjs
```

## Example systemd timer (every 5 minutes)
`/etc/systemd/system/carbon-ota-sync.service`:
```ini
[Unit]
Description=Sync UN1CA Carbon OTA manifests from GitHub
After=network-online.target

[Service]
Type=oneshot
Environment=OTA_OUT_DIR=/opt/alrios/ota
Environment=OTA_DEVICES=dm1q
ExecStart=/usr/bin/node /opt/alrios/carbon-un1ca-web/ota/sync_ota.mjs
```

`/etc/systemd/system/carbon-ota-sync.timer`:
```ini
[Unit]
Description=Run UN1CA Carbon OTA sync every 5 minutes

[Timer]
OnBootSec=1min
OnUnitActiveSec=5min
Persistent=true

[Install]
WantedBy=timers.target
```

## Large Full ZIP Hosting Notes (Google Drive >100 MB)
- Standard Google Drive share links return an HTML virus-scan warning page for files >100 MB (~8 GB Full ZIP) and enforce per-file daily download quotas.
- Options:
  1. **Local handoff (simplest):** OTA notifies user with version/changelog/SHA-256 → opens Drive/site in browser to save in `Download/` → user taps *Install local OTA package* → updater validates SHA-256 + `trust.der` and flashes via TWRP.
  2. **Hybrid (best UX):** Keep Full ZIP (~8 GB) on Google Drive (or SourceForge / Cloudflare R2: 10 GB free, $0 egress) and host small incremental/delta OTAs (~100–500 MB) on GitHub Releases (direct HTTPS download up to 2 GB).
  3. **Avoid** proxying 8 GB Drive downloads through `10.7.7.0`.
