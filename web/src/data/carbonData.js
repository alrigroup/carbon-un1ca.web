/**
 * UN1CA Carbon — Structured Product, Release, Devlog & Documentation Data
 * Source of truth synced from github.com/alrigroup/un1ca-carbon
 * Pure ES module data — zero HTML strings, zero runtime side effects.
 */

export const PRODUCT = {
  name: 'UN1CA Carbon',
  tagline: 'An open-source tweak of stock Samsung One UI that brings software-locked features from newer Galaxy phones to older devices—cleaned up, debloated, and tuned by the community.',
  version: 'v1.3',
  series: 'IX (One UI 9)',
  os: 'One UI 9.0 (IX) • Android 17 • SDK 37',
  targetDevice: 'Galaxy S23 (SM-S911B / SM-S9110 / dm1q)',
  baseFirmware: 'S911BXXSAGZL3',
  firmwareBit: 'FIRMWARE BIT A (SW REV: A / Binary A)',
  securityPatch: '2026-12-05',
  kernel: 'GoRhanHee Linux 5.15.220',
  root: 'KernelSU-Next + SuSFS v2.3.0 + NoMount v2.2.0',
  signing: 'OFFICIAL_CARBON_KEYS • RSA-4096 (release-keys)',
  organization: 'ALRI Group / ALRI Development',
  maintainer: '@alexsanderalri',
  license: 'ARGLP & Upstream GPL-3.0',
  repoUrl: 'https://github.com/alrigroup/un1ca-carbon',
  carbonTwrpUrl: 'https://github.com/alrigroup/carbon-twrp',
  issuesUrl: 'https://github.com/alrigroup/un1ca-carbon/issues',
  newIssueUrl: 'https://github.com/alrigroup/un1ca-carbon/issues/new',
  driveUrl: 'https://drive.google.com/file/d/1zMP0v5usSVnNqSCt1xUQe8hZcx3jhZ8a/view?usp=drive_link',
  driveFolderUrl: 'https://drive.google.com/drive/folders/1lWvasfMYxzV-fEZ3UvhUvL9PKS4u7G5J?usp=drive_link',
  ksuManagerUrl: 'https://t.me/ksunext_ci/15234',
  discordUrl: 'https://dsc.gg/alrigroup',
  telegramUrl: 'https://t.me/alexsanderalri',
  xdaUrl: 'https://xdaforums.com/t/rom-17-0-oneui-9-0-dm1q-s911b-un1ca-carbon-ix-v1-1-bit-a.4805565/',
};

export const HIGHLIGHTS = [
  {
    id: 'play-integrity-strong',
    category: 'Attestation & Stealth',
    title: 'Play Integrity Strong',
    metric: 'STRONG • 0 Detections',
    summary: 'Passes MEETS_BASIC_INTEGRITY, MEETS_DEVICE_INTEGRITY, and MEETS_STRONG_INTEGRITY out of the box with zero detections on Native Detector and Duck Detector.',
  },
  {
    id: 'rsa-4096-signing',
    category: 'Cryptography',
    title: 'RSA-4096 Private Signing',
    metric: 'OFFICIAL_CARBON_KEYS',
    summary: 'Completely decoupled from public AOSP test-keys. Every partition and system package is signed with ALRI GROUP’s dedicated 4-tier RSA 4096-bit keyset and audited via SLSA/SBOM manifests.',
  },
  {
    id: 'gorhanhee-kernel-stack',
    category: 'Kernel & Root',
    title: 'GoRhanHee Kernel + Stealth Root',
    metric: 'Linux 5.15.220 • SuSFS 2.3.0',
    summary: 'Pre-packaged Snapdragon 8 Gen 2 kernel featuring KernelSU-Next (build 33452), SuSFS v2.3.0, NoMount v2.2.0, and synchronized vendor/system DLKM modules.',
  },
  {
    id: 'display-calibration-120hz',
    category: 'Display & Motion',
    title: 'Native 120Hz Flat Display Calibration',
    metric: '5ms UI Latency • 0.85x Physics',
    summary: 'Zero-flicker adaptive 120Hz tuning on dm1q with Qualcomm WALT frame pacing on Skia Vulkan, 0.85x animation scaling, and purged Privacy Display red-dot artifacts.',
  },
  {
    id: 'authentic-fbe-v2',
    category: 'Storage Security',
    title: 'Authentic FBE v2 + Carbon TWRP Decrypt',
    metric: 'On-Demand • Non-Destructive',
    summary: 'Preserves genuine Samsung hardware-backed FBE v2 encryption on UFS 4.0. Custom Carbon TWRP (alrigroup/carbon-twrp) stays locked by default and decrypts Android 17 / One UI 9 on demand via PIN, password, or pattern—keyring-only with automatic /metadata and keystore2 protection, zero DFE hacks.',
  },
  {
    id: 'multilingual-now-nudge',
    category: 'Offline Intelligence',
    title: 'Multilingual Now Nudge',
    metric: '10 Languages • 214 Categories',
    summary: 'Instant offline contextual smart replies across WhatsApp, Telegram, and SMS in EN, PT, ES, ZH, DE, IT, JA, FR, KO, and ID with zero local LLM crash overhead.',
  },
  {
    id: 'pro-video-4k120',
    category: 'Camera & Imaging',
    title: 'Pro Video 4K 120 FPS & HDR Stability',
    metric: '4K @ 120fps • Superfine JPEG',
    summary: 'Unlocks 3840x2160 120 FPS Pro Video, continuous background music during recording, superfine JPEG encoding, stabilized 60 FPS HDR tone mapping, and native LOG Video toggles.',
  },
  {
    id: 'carbon-performance-selector',
    category: 'Performance',
    title: 'Carbon Performance Selector',
    metric: 'Light • Normal • Performance',
    summary: 'Native One UI Settings dropdown controlling Cortex-X3 and Adreno 740 clock floors, backed by 8 GB ZSTD ZRAM and KonaBess GPU voltage tuning.',
  },
  {
    id: 'standby-deep-sleep',
    category: 'Power Efficiency',
    title: 'Standby Deep Sleep Optimization',
    metric: '0.5%–0.8%/hr Idle Drain',
    summary: 'Eliminates 200+ hourly European carrier IMS wake loops and halts background sensor hub polling from SDHMS while preserving adaptive charging regulation.',
  },
];

export const FALLBACK_RELEASES = [
  {
    tag: 'IX-v1.3',
    name: 'UN1CA Carbon IX v1.3 [One UI 9.0 Stable / GZL3] — Galaxy S23 (dm1q)',
    channel: 'stable',
    publishedAt: '2026-12-26T22:35:00Z',
    baseFirmware: 'S911BXXSAGZL3',
    securityPatch: '2026-12-05',
    otaDatetime: 1798325650,
    buildFingerprint: 'unica/dm1q:1.3/b1c50277/1798325650:user/release-keys',
    compositeFingerprint: '07853efc4f8140c2ebb31a98e2ab41fa0934c7dd7385a05aa59a9e724c16dca7',
    filename: 'UN1CA_Carbon_IX_1.3_dm1q_GZL3.zip',
    size: '8.26 GiB',
    sha256: '0fcb4b425d513871b611273ff916d8685107f3013617c06e766c314c73fdca8d',
    downloadUrl: 'https://drive.google.com/file/d/1zMP0v5usSVnNqSCt1xUQe8hZcx3jhZ8a/view?usp=drive_link',
    driveFolderUrl: 'https://drive.google.com/drive/folders/1JfrnLCyikeH_eIIPW_vBN_mlB9qgh7MI?usp=drive_link',
    mirrors: [
      { id: 'gdrive', label: 'Google Drive (Primary)', url: 'https://drive.google.com/file/d/1zMP0v5usSVnNqSCt1xUQe8hZcx3jhZ8a/view?usp=drive_link', status: 'ready', primary: true },
      { id: 'sourceforge', label: 'SourceForge', url: '', status: 'planned' },
      { id: 'r2', label: 'Cloudflare R2', url: '', status: 'planned' },
    ],
    assets: [
      { name: 'UN1CA_Carbon_IX_1.3_dm1q_GZL3.zip.sha256', browser_download_url: 'https://drive.google.com/file/d/1E-GeLHHSVepsMTbrbwNiSxVwbtuw8nSK/view?usp=drive_link' },
      { name: 'build_manifest.json', browser_download_url: 'https://drive.google.com/file/d/1LpxYHUQ7SMAQxA3FWiiPTpl-4A33yVqK/view?usp=drive_link' },
      { name: 'build_forensic_audit.log', browser_download_url: 'https://drive.google.com/file/d/1pZxGtbsmou8uYBzA8SMuXOPhwi2eja9z/view?usp=drive_link' },
      { name: 'build_engine.log', browser_download_url: 'https://drive.google.com/file/d/10VVALtqjtBtj-MgFs4IZz5FS4qBFCINB/view?usp=drive_link' },
    ],
    releaseUrl: 'https://github.com/alrigroup/un1ca-carbon/releases/tag/IX-v1.3',
    highlights: [
      'Fixed HDR10 / HDR10+ (Issue #17): real HDR10+ playback (YouTube HBM_HDR / DISPLAY_P3) and 4K 60fps recording with true BT.2020 tags (HDR libraries patched by @Io2349io; preserving Log Video V1.0 & Audio Eraser).',
      'Introduced real native UN1CA Carbon OTA in Settings → Software Update (One UI × Carbon UI, 12h notifications, Full + Delta OTA, Google Drive & mirror fallback).',
      'Added S25 Ultra audio by Ronan, ViPER4Android-RE v2.1.1, Camera Smooth Zoom, Dressroom-Advanced (GZL3), Dynamic Island, Maximum Power Saving & Troubleshooting M3.',
      'Bundled custom Carbon TWRP (github.com/alrigroup/carbon-twrp — Archer, TWRP Team & ALRI Development) with Full OLED UI and non-destructive on-demand Android 17 FBE decryption (locked by default).',
      'Rebased on S911BXXSAGZL3 (One UI 9.0 • Android 17 • 2026-12-05 patch) and signed end-to-end with OFFICIAL_CARBON_KEYS (release-keys, Enforcing).',
    ],
    changelogSections: [
      {
        title: 'Display & HDR10 / HDR10+ (Issue #17)',
        items: [
          'Restored real HDR10+ playback across YouTube and streaming apps with proper HBM_HDR and DISPLAY_P3 handling.',
          'Fixed 4K 60fps HDR10+ camera recording with true BT.2020 color tags while preserving native Log Video V1.0 and Audio Eraser.',
          'HDR libraries patching contributed by @Io2349io.',
        ],
      },
      {
        title: 'UN1CA Carbon OTA (Native Updater)',
        items: [
          'Added native OTA client under Settings → Software Update with One UI × Carbon design language.',
          'Added periodic 12-hour background update checks with notifications and option to keep or delete downloaded packages.',
          'Implemented hybrid signed Full + Delta OTA selection, Google Drive download handling, and automatic fallback across ordered mirrors.',
        ],
      },
      {
        title: 'Audio, Camera & System Features',
        items: [
          'Integrated S25 Ultra audio modifications and enhancements by Ronan.',
          'Added ViPER4Android-RE v2.1.1 audio processing support.',
          'Enabled Camera Smooth Zoom and ported Dressroom-Advanced to GZL3.',
          'Added Dynamic Island, Maximum Power Saving, and Troubleshooting M3.',
        ],
      },
      {
        title: 'Embedded Custom Recovery (Carbon TWRP)',
        items: [
          'Integrated custom modded Carbon TWRP (github.com/alrigroup/carbon-twrp — credits: Archer, TWRP Team & ALRI Development) directly inside the official ROM ZIP.',
          'On-demand Android 17 / One UI 9 metadata + FBE decryption (locked by default; unlocks via PIN, Password, or 3×3 Pattern only when requested).',
          'Non-destructive data safety: keyring-only ephemeral FBE unlock (de_keyinstall), automatic /metadata encryption key snapshot/restore, tmpfs keystore2 DB shielding, and safe hermesd gating.',
          'Full OLED #000000 theme with live toggle to Stock TeamWin (carbon_theme), localized OTA overlay (Show/Hide Logs), and carbon_ota_prep automatic OTA staging.',
        ],
      },
      {
        title: 'Base Firmware, Security & Official Signing',
        items: [
          'Updated base firmware to Samsung S911BXXSAGZL3 (One UI 9.0 • Android 17 • SDK 37 • Security Patch 2026-12-05).',
          'Signed end-to-end with OFFICIAL_CARBON_KEYS (Enforcing, fingerprint: unica/dm1q:1.3/b1c50277/1798325650:user/release-keys).',
          'Carbon Engine composite build fingerprint: 07853efc4f8140c2ebb31a98e2ab41fa0934c7dd7385a05aa59a9e724c16dca7.',
        ],
      },
    ],
  },
  {
    tag: 'IX-v1.3-bit8-beta',
    name: 'UN1CA Carbon IX v1.3 [BIT 8 BETA by AzizOUT] — Galaxy S23 (dm1q)',
    channel: 'prerelease',
    publishedAt: '2026-12-29T00:00:00Z',
    baseFirmware: 'BIT 8 BETA (GZL3 Port)',
    securityPatch: '2026-12-05',
    filename: 'UN1CA_Carbon_IX_1.3_dm1q_GZL3_BIT8_BETAByAzizOut.zip',
    size: '8.22 GiB',
    sha256: '',
    downloadUrl: 'https://drive.google.com/file/d/1dLo1moG0DSlkdziCahWWl5NdzaFmWxCk/view?usp=drivesdk',
    mirrors: [
      {
        id: 'gdrive',
        label: 'Google Drive (Primary)',
        url: 'https://drive.google.com/file/d/1dLo1moG0DSlkdziCahWWl5NdzaFmWxCk/view?usp=drivesdk',
        status: 'ready',
        primary: true,
      },
    ],
    releaseUrl: 'https://github.com/alrigroup/un1ca-carbon/releases/tag/IX-v1.3-bit8-beta',
    highlights: [
      'Experimental Firmware BIT 8 BETA build ported by AzizOUT, based on UN1CA Carbon IX v1.3 (GZL3).',
      'Intended strictly for Galaxy S23 (dm1q) users on Firmware BIT 8 who want to test One UI 9.0 / Android 17.',
      'Users on Firmware BIT A (SW REV: A) should install the official stable IX-v1.3 release instead.',
    ],
    changelogSections: [
      {
        title: 'Release Notes & Compatibility',
        items: [
          'Experimental Firmware BIT 8 BETA port by AzizOUT based on UN1CA Carbon IX v1.3 (GZL3, security patch 2026-12-05).',
          'Do not mix with the official BIT A OTA feed (/ota/dm1q.json); this prerelease is distributed separately as a manual ZIP download.',
          'If your device is on Firmware BIT A (SW REV: A), use the official stable IX-v1.3 release instead.',
        ],
      },
    ],
  },
  {
    tag: 'IX-v1.2.1',
    name: 'UN1CA Carbon IX v1.2.1 [One UI 9.0 Stable / GZIF] — Galaxy S23 (dm1q)',
    channel: 'hotfix',
    publishedAt: '2026-11-16T22:17:22Z',
    filename: 'UN1CA_Carbon_IX_1.2.1_dm1q_GZIF.zip',
    size: '8.17 GB',
    sha256: '6c5298303896cccb3eabf9676d67fb8bbed584703d9ae4dfb774ca0b8c45ead3',
    downloadUrl: 'https://drive.google.com/file/d/1uz2626y9vmr4lhf3B3-ja9JbFrRYWu69/view?usp=drive_link',
    releaseUrl: 'https://github.com/alrigroup/un1ca-carbon/releases/tag/IX-v1.2.1',
    highlights: [
      'Restored WindowManagerService null-safety for mPrivacyDisplayController, resolving Quick Settings edit crashes and Rescue Party reboot loops.',
      'Guarded AudioTask microphone capture in framework.jar so Camera launches cleanly while Spotify, Apple Music, or YouTube Music plays in the background.',
      'Preserved zero-red-dot Display Settings integrity on dm1q hardware.',
      'Dirty flash supported over v1.0, v1.1, and v1.2 via TWRP or adb sideload.',
    ],
    changelogSections: [
      {
        title: 'SystemUI & WindowManager Null-Safety (Hotfix)',
        items: [
          'Added null-pointer guard in WindowManagerService (services.jar) for mPrivacyDisplayController so getPrivacyDisplayCustomAppList returns an empty ArrayList instead of throwing NullPointerException.',
          'Ensured requestPrivacyDisplayEnable restores Binder identity safely and setAppPolicy returns early on dm1q hardware.',
          'Eliminated Android Rescue Party reboot loops triggered by repeated SystemUI crashes.',
          'Preserved SEC_FLOATING_FEATURE_LCD_CONFIG_PRIVACY_DISPLAY=0 to keep Display Settings free of persistent red badges.',
        ],
      },
      {
        title: 'Camera & Background Audio Stabilization (Hotfix)',
        items: [
          'Wrapped AudioRecord.Builder.build() and state checks in com.samsung.android.speech.AudioTask (framework.jar) with an exception guard.',
          'Prevented com.sec.android.app.camera crashes when concurrent background music playback causes Qualcomm audio HAL to reject voice-command capture.',
          'Maintained full camera voice control operation when no background media playback is active.',
        ],
      },
    ],
  },
  {
    tag: 'IX-v1.2',
    name: 'UN1CA Carbon IX v1.2 [One UI 9.0 Stable / GZIF] — Galaxy S23 (dm1q)',
    channel: 'stable',
    publishedAt: '2026-11-16T03:48:47Z',
    filename: 'UN1CA_Carbon_IX_1.2_dm1q_GZIF.zip',
    size: '8.17 GB',
    sha256: '4044a3e208d5f51c47e14690394d9915ad86c6b861ece21b3131e37db5682a0f',
    downloadUrl: 'https://drive.google.com/file/d/1KnW7g478gRYDkx1WvqnmXkuVrsfneZu1/view?usp=drive_link',
    releaseUrl: 'https://github.com/alrigroup/un1ca-carbon/releases/tag/IX-v1.2',
    highlights: [
      'Upstreamed GoRhanHee Kernel to Linux 5.15.220 with KernelSU-Next build 33452, SuSFS v2.3.0, and NoMount v2.2.0.',
      'Built native 10-language offline Now Nudge contextual engine covering 214 semantic categories with zero-config first-boot activation.',
      'Unlocked 4K 120 FPS Pro Video, continuous music during recording, superfine JPEG, and stabilized 60 FPS HDR tone mapping.',
      'Mitigated IMS alarm loops and SDHMS sensor wakelocks, restoring 0.5%–0.8%/hr deep sleep standby drain.',
    ],
    changelogSections: [
      {
        title: 'User Interface, Display & Aesthetics',
        items: [
          'Purged unsupported Privacy Display overlays from SecSettings, SystemUI, and services.jar to eliminate the permanent Display red dot badge.',
          'Standardized Advanced Power Menu icons (Recovery and Flight Mode) with native 60dp circular framing.',
          'Restored all 4 high-resolution Galaxy S23 stock wallpapers (Botanic Green, Cotton Flower, Misty Lilac, Phantom Black).',
          'Added authentic Samsung One UI animated boot animation as a selectable third option in Carbon Settings.',
          'Calibrated system default window, transition, and animator scales to 0.85x for snappy 120Hz responsiveness.',
        ],
      },
      {
        title: 'Camera & Media Subsystem',
        items: [
          'Unlocked 4K 120 FPS recording in Pro Video and Slow Motion modes on Snapdragon 8 Gen 2.',
          'Enabled continuous background music playback during video recording, superfine JPEG default quality, and in-call camera activation.',
          'Aligned 60 FPS camcorder modes on the ISOCELL S5KGN3 sensor to 8-bit multi-frame HDR, resolving Spectra ISP tone mapping collapse and ISO 6400 lock.',
          'Preserved native LOG Video and HDR/HLG dynamic range toggles.',
        ],
      },
      {
        title: 'Battery, Power & Standby Efficiency',
        items: [
          'Throttled unprovisioned European carrier IMS switch loops, eliminating 200+ wake alarms per hour.',
          'Revoked ACTIVITY_RECOGNITION and BODY_SENSORS permissions from SamsungDeviceHealthManagerService (sdhms) to freeze idle sensor polling.',
          'Validated genuine deep sleep standby drain at 0.5%–0.8% per hour.',
        ],
      },
      {
        title: 'Intelligence, AI & Mainline Subsystems',
        items: [
          'Engineered offline 10-language Now Nudge pipeline (EN, PT, ES, ZH, DE, IT, JA, FR, KO, ID) in SamsungSmartSuggestions.apk with automatic first-boot defaults.',
          'Bumped AODService_v80 versionCode to 999999999 to eliminate Galaxy Store update signature clashes.',
          'Preserved native S23 apexd and gsid binaries so Google Play System Updates persist cleanly across reboots.',
          'Integrated Samsung Now Brief (Moments.apk) and 400-dimension neural AI Semantic Search in Settings.',
        ],
      },
      {
        title: 'Kernel, Audio HAL & SM-S9110 Support',
        items: [
          'Upstreamed GoRhanHee Kernel to Linux 5.15.220 with KernelSU-Next (build 33452), SuSFS v2.3.0, and NoMount v2.2.0.',
          'Verified Qualcomm WALT scheduler topology delivering 5ms median Skia Vulkan UI frame latency.',
          'Stabilized SoundAlive 2025 PAL graph audio routing and advanced SM-S9110 Dual-SIM RIL triggers to early-init.',
        ],
      },
    ],
  },
  {
    tag: 'v1.1',
    name: 'UN1CA Carbon IX v1.1 [One UI 9.0 Stable / GZIF] — Galaxy S23 (dm1q)',
    channel: 'stable',
    publishedAt: '2026-10-25T04:30:03Z',
    filename: 'UN1CA_Carbon_IX_1.1_dm1q_GZIF.zip',
    size: '8.04 GB',
    sha256: 'cd77ec82803072cdba05b755ad7d5ff1d75ceaf4efe88281fe932a42d7ed5c8f',
    downloadUrl: 'https://drive.google.com/file/d/1unr3tUWE6bpBaLCgJuGhLvDMZ6jZrZIg/view?usp=sharing',
    releaseUrl: 'https://github.com/alrigroup/un1ca-carbon/releases/tag/v1.1',
    highlights: [
      'Promoted ROM base to official Samsung production firmware S911BXXUAGZIF (Firmware Bit A).',
      'Introduced universal SM-S911B and SM-S9110 hardware detection with dynamic eSIM / Dual-SIM provisioning.',
      'Launched ALRI GROUP private RSA-4096 4-tier signing and Carbon Engine C++20 DAG build pipeline.',
      'Introduced Carbon Performance Selector, 8 GB ZSTD ZRAM, and KonaBess Adreno 740 GPU tuning.',
    ],
    changelogSections: [
      {
        title: 'Base Firmware & Multi-Variant Hardware',
        items: [
          'Promoted base from beta ZZI8 to Samsung official production firmware S911BXXUAGZIF (SW REV A).',
          'Unified installer for European/Global SM-S911B and HK/TW/CN SM-S9110 Galaxy S23 hardware.',
          'Added dynamic boot-time hardware initialization (unica_hardware_variant.rc) for DSDS on S9110 and eSIM on S911B.',
        ],
      },
      {
        title: 'Security & Private Signing',
        items: [
          'Signed production partitions and APKs with ALRI GROUP 4-tier RSA 4096-bit keyset (platform, releasekey, media, shared).',
          'Implemented framework signature masking hooks in services.jar and purged KmxService and fabric_crypto to stop Samsung Account session logouts.',
        ],
      },
      {
        title: 'Performance, Audio & Build Infrastructure',
        items: [
          'Added native Light, Normal, and Performance selector in SecSettings alongside 8 GB ZSTD ZRAM and KonaBess GPU worker.',
          'Fixed Bixby Text Call Qualcomm PAL routing, added Audio Eraser neural separation, and bypassed SmartView/Wireless DeX HDCP blocks.',
          'Migrated build pipeline to Carbon Engine C++20 with DAG caching and cryptographic SLSA/SBOM build manifests.',
        ],
      },
    ],
  },
];

export const CREATOR_POSTS = [
  {
    id: 'rsa-4096-and-play-integrity-strong',
    date: '2026-10-26',
    author: '@alexsanderalri',
    role: 'Lead Architect, ALRI Development',
    tag: 'Security & Cryptography',
    title: 'Leaving AOSP Test-Keys Behind: RSA-4096 Signing & Play Integrity Strong',
    summary: 'How we decoupled UN1CA Carbon from public AOSP keys, built an audited C++20 SLSA/SBOM pipeline, and achieved clean Strong Integrity without compromising daily-driver stability.',
    body: [
      'Most custom ROMs still ship signed with public AOSP test-keys—an immediate red flag for modern banking apps, Play Integrity evaluators, and runtime security auditors. Starting with UN1CA Carbon IX v1.1, we completely severed that dependency by generating a dedicated 4-tier RSA 4096-bit corporate keyset (platform, releasekey, media, and shared) managed exclusively under OFFICIAL_CARBON_KEYS.',
      'Signing alone is only half the equation on Samsung hardware. When a bootloader is unlocked (Knox 0x1), Samsung’s KmxService and fabric_crypto daemons repeatedly desynchronize cryptographic sessions, causing spontaneous Samsung Account logouts. We permanently removed those daemons and paired our private keyset with targeted framework signature hooks in services.jar so privileged system apps operate cleanly while setup-wizard integrity stays intact.',
      'To guarantee reproducibility and auditability, we replaced legacy monolithic bash scripts with Carbon Engine C++20—an input-addressed DAG orchestrator that emits a full cryptographic build_manifest.json and human-readable forensic audit log for every single release. Combined with our stealth kernel stack, UN1CA Carbon passes MEETS_BASIC_INTEGRITY, MEETS_DEVICE_INTEGRITY, and MEETS_STRONG_INTEGRITY with zero detections across Native Detector and Duck Detector.',
    ],
  },
  {
    id: 'gorhanhee-kernel-and-stealth-stack',
    date: '2026-11-14',
    author: '@alexsanderalri',
    role: 'Lead Architect, ALRI Development',
    tag: 'Kernel & Systems',
    title: 'Inside the GoRhanHee Linux 5.15.220 + SuSFS v2.3.0 Stealth Stack',
    summary: 'Synchronizing Snapdragon 8 Gen 2 kernel modules, WALT frame pacing, KernelSU-Next build 33452, and NoMount v2.2.0 for invisible root and 5ms Skia Vulkan latency.',
    body: [
      'Delivering reliable root access on Android 17 without tripping anti-tamper heuristics requires tight alignment between the kernel, ramdisk, and dynamic loadable kernel modules. In IX v1.2, we upstreamed our integrated GoRhanHee kernel to Linux 5.15.220 for the Snapdragon 8 Gen 2 (sm8550/kalama) platform.',
      'Rather than bolting root managers onto userspace, the kernel compiles KernelSU-Next (build 33452), SuSFS v2.3.0, and NoMount v2.2.0 directly into the driver layer while keeping vendor_dlkm and system_dlkm images strictly synchronized. This eliminates mount-table leaks and binder starvation freezes under heavy multitasking load.',
      'On the scheduling side, we validated the Qualcomm WALT governor topology alongside our 0.85x One UI animation calibration. The result is a verified 5ms median UI rendering latency on Skia Vulkan, paired with an 8 GB ZSTD ZRAM swap pool and native Light, Normal, and Performance profiles accessible directly from Samsung Settings.',
    ],
  },
  {
    id: 'now-nudge-10-language-offline-engine',
    date: '2026-11-15',
    author: '@alexsanderalri',
    role: 'Lead Architect, ALRI Development',
    tag: 'On-Device Intelligence',
    title: 'Engineering Now Nudge: Instant 10-Language Contextual Replies Without LLM Crashes',
    summary: 'Why we built NowNudgeConversationBridge directly into SamsungSmartSuggestions.apk to deliver 214 semantic reply categories across 10 languages with zero battery penalty.',
    body: [
      'Porting One UI 9.0’s contextual intelligence to the Galaxy S23 exposed a harsh reality: spinning up a multi-gigabyte local LLM just to suggest a quick reply in WhatsApp or Telegram causes severe memory pressure, thermal spikes, and frequent background crashes on 8 GB RAM hardware.',
      'Instead of shipping a fragile heavyweight inference loop, we engineered an offline deterministic contextual pipeline directly inside SamsungSmartSuggestions.apk (classes15.dex via NowNudgeConversationBridge). It maps incoming messages across 214 semantic categories in 10 global languages—English, Portuguese (PT-BR), Spanish, Mandarin Chinese, German, Italian, Japanese, French, Korean, and Indonesian.',
      'We also automated first-boot provisioning through now_nudge_defaults.sh so Now Nudge, Now Brief, Smart Suggestions, and HoneyBoard’s Writing Assistant initialize out of the box with zero manual setup. Users get instant contextual reply pills across WhatsApp, Telegram, and SMS with effectively zero standby overhead.',
    ],
  },
  {
    id: 'deep-sleep-wakelocks-and-hotfix-v121',
    date: '2026-11-16',
    author: '@alexsanderalri',
    role: 'Lead Architect, ALRI Development',
    tag: 'Power & Reliability',
    title: 'Hunting 200+ Hourly Wakelocks & Hardening SystemUI in Hotfix v1.2.1',
    summary: 'How we cut idle drain to 0.5%–0.8%/hr by silencing carrier IMS retry loops and SDHMS sensor polling, followed by rapid null-safety fixes in IX v1.2.1.',
    body: [
      'Standby battery drain on ported Samsung firmware almost always traces back to two silent culprits: unprovisioned carrier IMS daemons and runaway health-service sensor polling. In our telemetry analysis of European SIM profiles, imsservice was firing over 200 wake alarms per hour—burning roughly 525 mAh overnight without the screen ever turning on.',
      'By enforcing persist.radio.imsserviceswitch=false, ro.telephony.ims.alarm_throttle=true, and CscFeature_IMS_EnableAutoRetry=FALSE—and revoking continuous ACTIVITY_RECOGNITION and BODY_SENSORS polling permissions from SamsungDeviceHealthManagerService (sdhms)—we restored authentic deep sleep at 0.5%–0.8% per hour while keeping adaptive charging protection untouched.',
      'Hours after v1.2 shipped, community reports highlighted two edge cases: a NullPointerException in WindowManagerService when editing Quick Settings due to a null mPrivacyDisplayController on dm1q, and a Camera crash when opening the viewfinder during active background music playback. Within 18 hours we shipped Hotfix v1.2.1 with strict null-safety guards in services.jar and an exception-safe AudioTask wrapper in framework.jar—verifying both fixes as a clean dirty flash.',
    ],
  },
];

export const FEEDBACK_TOPICS = [
  {
    id: 'bug-report',
    title: 'Bug Report',
    label: 'bug',
    description: 'Report crashes, UI glitches, camera regressions, or standby drain. Include your device variant (SM-S911B / SM-S9110), ROM version, and logcat if available.',
    cta: 'Open Bug Report',
    url: 'https://github.com/alrigroup/un1ca-carbon/issues/new?labels=bug&title=%5BBug%5D%20&body=**Device%20Variant%20(SM-S911B%20%2F%20SM-S9110):**%0A**UN1CA%20Carbon%20Version:**%20IX%20v1.3%0A**Clean%20or%20Dirty%20Flash:**%0A%0A**Description:**%0A%0A**Steps%20to%20Reproduce:**%0A1.%20%0A2.%20%0A%0A**Logcat%20%2F%20Screenshots:**%0A',
  },
  {
    id: 'feature-request',
    title: 'Feature Request',
    label: 'enhancement',
    description: 'Propose new Carbon Settings toggles, One UI 9.0 system ports, localization improvements, or UX refinements for upcoming IX releases.',
    cta: 'Request Feature',
    url: 'https://github.com/alrigroup/un1ca-carbon/issues/new?labels=enhancement&title=%5BFeature%5D%20&body=**Feature%20Summary:**%0A%0A**Use%20Case%20%2F%20Benefit:**%0A%0A**Technical%20References%20(Optional):**%0A',
  },
  {
    id: 'device-port-request',
    title: 'Device Port Request',
    label: 'enhancement',
    description: 'Interested in bringing UN1CA Carbon to another Galaxy device or volunteering as a device tester/maintainer? Share hardware specs and firmware details.',
    cta: 'Submit Port Inquiry',
    url: 'https://github.com/alrigroup/un1ca-carbon/issues/new?labels=enhancement&title=%5BDevice%20Port%5D%20&body=**Target%20Device%20Model%20%26%20Codename:**%0A**Chipset%20%2F%20SoC:**%0A**Current%20Bootloader%20Bit:**%0A**Can%20you%20test%20builds%20%26%20capture%20logcats%3F:**%20Yes%20%2F%20No%0A',
  },
  {
    id: 'kernel-performance-tuning',
    title: 'Kernel & Performance Tuning',
    label: 'enhancement',
    description: 'Share WALT scheduler benchmarks, Adreno 740 GPU voltage curves, ZRAM profiles, or SuSFS / KernelSU-Next compatibility observations.',
    cta: 'Submit Tuning Feedback',
    url: 'https://github.com/alrigroup/un1ca-carbon/issues/new?labels=enhancement&title=%5BKernel%2FPerformance%5D%20&body=**Performance%20Profile%20(Light%20%2F%20Normal%20%2F%20Performance):**%0A**Kernel%20Version:**%20GoRhanHee%205.15.220%0A**Workload%20%2F%20Metric%20Observed:**%0A%0A**Proposed%20Tuning%20or%20Telemetry:**%0A',
  },
];

export const INSTALL_STEPS = [
  {
    step: 1,
    title: 'Verify Bootloader Firmware Bit A & Unlock',
    warning: 'FIRMWARE BIT A REQUIRED (SW REV: A / Binary A). Flashing UN1CA Carbon IX on an older bootloader bit will fail to boot. Upgrade to official S911BXXSAGZL3 (Bit A) via Odin first if needed.',
    details: 'Confirm your Galaxy S23 (SM-S911B or SM-S9110 / dm1q) is running Firmware Bit A with OEM Unlocking enabled and bootloader unlocked.',
    command: null,
  },
  {
    step: 2,
    title: 'Download & Verify SHA-256 Checksum',
    warning: null,
    details: 'Download UN1CA_Carbon_IX_1.3_dm1q_GZL3.zip (8.26 GiB) from the official Google Drive mirror (or upcoming SourceForge / Cloudflare R2 mirrors) and verify its cryptographic integrity before transferring to the device.',
    command: 'sha256sum UN1CA_Carbon_IX_1.3_dm1q_GZL3.zip # Expected: 0fcb4b425d513871b611273ff916d8685107f3013617c06e766c314c73fdca8d',
  },
  {
    step: 3,
    title: 'Boot Embedded Carbon TWRP & Prepare Partitions',
    warning: 'Clean installs require Format Data (typing yes) to initialize authentic Samsung FBE v2 encryption. Back up all internal storage beforehand.',
    details: 'UN1CA Carbon IX v1.3 bundles custom Carbon TWRP (github.com/alrigroup/carbon-twrp — Archer, TWRP Team & ALRI Development) directly in the ZIP. It stays locked by default and decrypts Android 17 / One UI 9 on demand via PIN, Password, or 3×3 Pattern without compromising your data. For a clean install, go to Wipe > Format Data, type yes, and confirm. Upgrading from IX v1.0, v1.1, v1.2, or v1.2.1 supports dirty flashing or native OTA.',
    command: null,
  },
  {
    step: 4,
    title: 'Flash Signed Package via TWRP, ADB Sideload, or Native OTA',
    warning: null,
    details: 'Transfer the verified ZIP to /sdcard/ via MTP or USB-OTG and flash via TWRP Install, stream directly over ADB Sideload, or install via Settings → Software Update (UN1CA Carbon OTA).',
    command: 'adb sideload UN1CA_Carbon_IX_1.3_dm1q_GZL3.zip',
  },
  {
    step: 5,
    title: 'Reboot System & Install KernelSU-Next Manager',
    warning: null,
    details: 'Tap Reboot System in TWRP. First boot takes 2–4 minutes while ART and Now Nudge defaults initialize. Install KernelSU-Next CI Build #15234 to manage root permissions and SuSFS stealth modules.',
    command: null,
  },
];

export const FAQ = [
  {
    id: 'firmware-bit-a',
    question: 'Why does UN1CA Carbon IX require Firmware Bit A (SW REV A)?',
    answer: 'UN1CA Carbon IX v1.3 is built directly on Samsung’s production One UI 9.0 / Android 17 firmware (S911BXXSAGZL3), whose trustzone, modem, and bootloader partitions enforce Binary A (SW REV A). Attempting to boot Android 17 vendor blobs on older bootloader bits causes signature or TrustZone panics. Always flash the matching Bit A base via Odin before installing.',
  },
  {
    id: 'dirty-flash-vs-clean',
    question: 'Can I dirty flash IX v1.3 over an earlier UN1CA Carbon build?',
    answer: 'Yes. Upgrading from UN1CA Carbon IX v1.0, v1.1, v1.2, or v1.2.1 to IX v1.3 is supported via dirty flash in TWRP, adb sideload (wipe Cache and Dalvik after flashing), or the native UN1CA Carbon OTA updater. If you are coming from Stock One UI or another custom ROM, a full Format Data in TWRP is mandatory to properly initialize authentic Samsung FBE v2 encryption.',
  },
  {
    id: 'carbon-twrp-decrypt',
    question: 'How does Carbon TWRP decrypt Android 17 / One UI 9 without risking my data?',
    answer: 'Carbon TWRP (github.com/alrigroup/carbon-twrp) boots locked by default and performs on-demand metadata + FBE decryption only when you enter your PIN, password, or 3×3 pattern. Kernel keys are loaded ephemerally into the keyring only (never persisted to disk), /metadata encryption keys are automatically snapshotted and restored around /data mounts, keystore2 runs against a tmpfs-shielded copy of persistent.sqlite, and hermesd is safely gated so normal Android boot and user data stay intact.',
  },
  {
    id: 'play-integrity-banking',
    question: 'Do banking apps, Google Wallet, and Play Integrity Strong work?',
    answer: 'Yes. UN1CA Carbon IX ships signed with private ALRI GROUP RSA-4096 keys (zero AOSP test-keys) and integrates GoRhanHee Linux 5.15.220 with KernelSU-Next, SuSFS v2.3.0, and NoMount v2.2.0. Out of the box, it passes MEETS_BASIC_INTEGRITY, MEETS_DEVICE_INTEGRITY, and MEETS_STRONG_INTEGRITY with zero detections on Native Detector and Duck Detector.',
  },
  {
    id: 's911b-vs-s9110',
    question: 'Is the same ZIP compatible with both SM-S911B and SM-S9110?',
    answer: 'Yes. Since IX v1.1, UN1CA Carbon ships as a single universal dm1q package. Our early-init hardware detection script (unica_hardware_variant.rc) automatically configures Dual-SIM Dual-Standby (DSDS) for Hong Kong, Taiwan, and China SM-S9110 units while preserving native eSIM functionality on Global and European SM-S911B units.',
  },
  {
    id: 'private-rsa-keys-and-manifest',
    question: 'How can I verify that a downloaded build is authentic and untampered?',
    answer: 'Every official release is signed with OFFICIAL_CARBON_KEYS (RSA-4096) and published alongside a .sha256 checksum file, an SLSA/SBOM build_manifest.json cataloging deep hashes of every recompiled APK and JAR, and a human-readable build_forensic_audit.log generated by Carbon Engine C++20.',
  },
  {
    id: 'play-system-and-galaxy-store',
    question: 'Will Google Play System Updates or Galaxy Store break system apps?',
    answer: 'No. In IX v1.2, we preserved native Galaxy S23 apexd and gsid binaries so Android 17 Google Play System (Mainline) updates stage and persist across reboots without rolling back. We also bumped AODService_v80 versionCode to 999999999 so Galaxy Store recognizes it as up to date and never triggers signature-mismatch update errors.',
  },
];

export const CREDITS_GROUPS = [
  {
    id: 'core-leadership',
    eyebrow: 'Core Leadership & Organization',
    title: 'Project Owner & ALRI Development Team',
    description:
      'UN1CA Carbon is owned and directed by @alexsanderalri, built together with the entire ALRI Development engineering team.',
    members: [
      {
        name: '@alexsanderalri',
        role: 'Project Owner, Commander & Lead Architect',
        tag: 'Founder',
        primary: true,
        contribution:
          'Commands and owns the UN1CA Carbon project—directing architecture, Carbon Engine C++20, RSA-4096 signing, native OTA infrastructure, Carbon TWRP, and release engineering for Galaxy S23 (dm1q).',
        url: 'https://github.com/alexsanderalri',
        urlLabel: 'GitHub Profile',
      },
      {
        name: 'ALRI Development Team',
        role: 'Core Engineering & ALRI Group',
        tag: 'Core Team',
        primary: true,
        contribution:
          'A sincere thank-you to the entire ALRI Development team for building, auditing, testing, and maintaining UN1CA Carbon together across ROM engineering, infrastructure, security, and web systems.',
        url: 'https://alri.dev/',
        urlLabel: 'alri.dev',
      },
    ],
  },
  {
    id: 'display-camera-audio',
    eyebrow: 'Feature Contributors',
    title: 'Display, Camera & Audio',
    description:
      'Specialized fixes, patches, and ports powering HDR10+, camera capabilities, and flagship audio tuning.',
    members: [
      {
        name: '@Io2349io',
        role: 'HDR Libraries Patching',
        tag: 'IX-v1.3 • Issue #17',
        contribution:
          'Patched the HDR libraries enabling real HDR10/HDR10+ playback (HBM_HDR / DISPLAY_P3) and proper 4K 60fps HDR10+ camera tone mapping on Galaxy S23 (dm1q).',
      },
      {
        name: 'Ronan',
        role: 'Galaxy S25 Ultra Audio Tuning',
        tag: 'IX-v1.3',
        contribution:
          'Contributed Galaxy S25 Ultra audio modifications and acoustic tuning integrated into UN1CA Carbon IX v1.3.',
      },
      {
        name: 'Ufuk Kilidi',
        role: 'Horizontal Lock 360° Engine',
        tag: 'Upcoming v1.4',
        contribution:
          'Author of the Horizontal Lock 360° engine planned for upcoming UN1CA Carbon v1.4.',
      },
      {
        name: 'ViPER4Android-RE Team',
        role: 'Audio Processing Engine',
        tag: 'v2.1.1',
        contribution:
          'Maintainers of ViPER4Android-RE v2.1.1 integrated for advanced audio equalization and DSP control.',
      },
    ],
  },
  {
    id: 'recovery-kernel-root',
    eyebrow: 'Low-Level Platform',
    title: 'Recovery, Kernel & Stealth Root',
    description:
      'Upstream foundations behind Carbon TWRP decryption, Snapdragon 8 Gen 2 kernel performance, and clean attestation.',
    members: [
      {
        name: 'Archer & TWRP Team',
        role: 'TWRP Base for dm1q',
        tag: 'Carbon TWRP',
        contribution:
          'Base Team Win Recovery Project build for Galaxy S23 (dm1q) that Carbon TWRP builds upon.',
        url: 'https://github.com/alrigroup/carbon-twrp',
        urlLabel: 'Carbon TWRP Repo',
      },
      {
        name: 'naden01',
        role: 'Reference FBE Decryption Architecture',
        tag: 'android_device_samsung_pa1q',
        contribution:
          'Reference Android 17 / One UI 9 decryption architecture (S25 pa1q) adapted for non-destructive on-demand dm1q decryption in Carbon TWRP.',
      },
      {
        name: 'GoRhanHee',
        role: 'Snapdragon 8 Gen 2 Kernel',
        tag: 'Linux 5.15.220',
        contribution:
          'Maintainer of the GoRhanHee Linux 5.15.220 kernel tuned with WALT scheduling and DLKM synchronization for sm8550/kalama.',
      },
      {
        name: 'KernelSU-Next, SuSFS & NoMount',
        role: 'Stealth Root & Mount-Hiding Stack',
        tag: 'Kernel Stack',
        contribution:
          'Integrated kernel-level root management, SuSFS v2.3.0 stealth hooks, and NoMount v2.2.0 keeping Play Integrity Strong.',
      },
    ],
  },
  {
    id: 'upstream-community',
    eyebrow: 'Ecosystem',
    title: 'Upstream & Community Ports',
    description:
      'Open-source upstream frameworks and community-maintained bootloader variants.',
    members: [
      {
        name: 'UN1CA Project (salvogiangri / BlackMesa123 & Team)',
        role: 'Original Foundation',
        tag: 'Upstream Base',
        contribution:
          'The original UN1CA project and team whose One UI porting framework served as the foundation upon which UN1CA Carbon was built.',
      },
      {
        name: 'Rezoss-Reza',
        role: 'One UI 9.0 / Android 17 Porting',
        tag: 'UN1CA Sembilan',
        contribution:
          'Ported and patched the legacy UN1CA project forward to the One UI 9.0 / Android 17 base and inspired the native OTA architecture.',
      },
      {
        name: 'NPL Team (Cosine & Ninzanerdk)',
        role: 'NPL ROM Components & Mods',
        tag: 'NPL ROM',
        contribution:
          'Credited for their work on NPL ROM modules, mods, and assets integrated into UN1CA Carbon.',
      },
      {
        name: 'AzizOUT',
        role: 'Community Port Maintainer',
        tag: 'IX-v1.3-bit8-beta',
        contribution:
          'Maintainer of the experimental Firmware BIT 8 BETA port based on UN1CA Carbon IX v1.3 (GZL3) for BIT 8 Galaxy S23 devices.',
        url: 'https://github.com/alrigroup/un1ca-carbon/releases/tag/IX-v1.3-bit8-beta',
        urlLabel: 'Release Notes',
      },
    ],
  },
];
