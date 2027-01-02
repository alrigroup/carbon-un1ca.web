#!/usr/bin/env node
/*
 * Copyright (c) 2027 ALRIGROUP and its affiliates.
 * Zero-dependency ALRIOS Node worker serving /ota/dm1q.json for un1ca-carbon.alri.dev.
 *
 * Serves the bundled fallback manifest immediately at startup (Landlock-safe, in-memory)
 * and periodically refreshes from GitHub Releases (or raw GitHub fallback) with full
 * schema validation via validateManifest() before atomically swapping the buffer.
 */

import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateManifest } from './sync_ota.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 3018);
const HOST = process.env.HOST || '127.0.0.1';
const DEVICE = process.env.OTA_DEVICE || 'dm1q';
const REPO = process.env.OTA_GITHUB_REPO || 'alrigroup/un1ca-carbon';
const SYNC_INTERVAL_MS = Number(process.env.OTA_SYNC_INTERVAL_MS || 5 * 60 * 1000);

const SOURCE_URLS = [
  process.env.OTA_SOURCE_URL,
  `https://github.com/${REPO}/releases/latest/download/${DEVICE}.json`,
  `https://raw.githubusercontent.com/${REPO}/main/ota/${DEVICE}.json`,
].filter((u) => typeof u === 'string' && u.trim().length > 0);

function sha256(buf) {
  return createHash('sha256').update(buf).digest('hex');
}

function loadFallbackManifest() {
  const candidates = [
    join(HERE, `${DEVICE}.json`),
    resolve(HERE, '..', 'web', 'public', 'ota', `${DEVICE}.json`),
  ];
  for (const path of candidates) {
    if (!existsSync(path)) continue;
    try {
      const rawBuf = readFileSync(path);
      validateManifest(rawBuf.toString('utf-8'), DEVICE);
      return { buf: rawBuf, hash: sha256(rawBuf), source: `local:${path}` };
    } catch (err) {
      console.warn(`[OTA-WORKER] invalid fallback ${path}: ${err.message}`);
    }
  }
  const emptyBuf = Buffer.from(JSON.stringify({ response: [] }, null, 2) + '\n', 'utf-8');
  return { buf: emptyBuf, hash: sha256(emptyBuf), source: 'empty' };
}

let state = {
  ...loadFallbackManifest(),
  lastSync: new Date().toISOString(),
  lastCheck: null,
};

async function refreshFromGitHub() {
  state.lastCheck = new Date().toISOString();
  for (const url of SOURCE_URLS) {
    try {
      const res = await fetch(url, {
        redirect: 'follow',
        headers: {
          Accept: 'application/json',
          'User-Agent': 'carbon-un1ca-ota-worker/1.0',
        },
        signal: AbortSignal.timeout(10000),
      });
      if (!res.ok) continue;
      const rawBuf = Buffer.from(await res.arrayBuffer());
      const parsed = validateManifest(rawBuf.toString('utf-8'), DEVICE);
      if (!Array.isArray(parsed.response) || parsed.response.length === 0) continue;

      const remoteHash = sha256(rawBuf);
      if (remoteHash !== state.hash) {
        state = {
          buf: rawBuf,
          hash: remoteHash,
          source: url,
          lastSync: new Date().toISOString(),
          lastCheck: state.lastCheck,
        };
        console.log(`[OTA-WORKER] updated ${DEVICE}.json (${remoteHash.slice(0, 12)}) from ${url}`);
      } else {
        state.source = url;
        state.lastSync = new Date().toISOString();
      }
      return;
    } catch {
      // Try next source URL; keep current valid in-memory manifest
    }
  }
}

function sendJson(res, status, method, bodyBuf, extraHeaders = {}) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': bodyBuf.length,
    'X-Content-Type-Options': 'nosniff',
    'Access-Control-Allow-Origin': '*',
    ...extraHeaders,
  });
  res.end(method === 'HEAD' ? undefined : bodyBuf);
}

const server = createServer((req, res) => {
  const method = (req.method || 'GET').toUpperCase();
  if (method !== 'GET' && method !== 'HEAD') {
    const body = Buffer.from('{"error":"method_not_allowed"}\n', 'utf-8');
    sendJson(res, 405, 'GET', body, { Allow: 'GET, HEAD' });
    return;
  }

  let pathname = '/';
  try {
    pathname = new URL(req.url || '/', `http://${HOST}:${PORT}`).pathname;
  } catch {
    pathname = '/';
  }

  if (pathname === `/ota/${DEVICE}.json` || pathname === `/${DEVICE}.json`) {
    sendJson(res, 200, method, state.buf, {
      'Cache-Control': 'public, max-age=60',
      ETag: `"${state.hash.slice(0, 16)}"`,
    });
    return;
  }

  if (pathname === '/ota/health' || pathname === '/health') {
    const payload = Buffer.from(
      JSON.stringify({
        ok: true,
        device: DEVICE,
        source: state.source,
        lastSync: state.lastSync,
        lastCheck: state.lastCheck,
        sha256: state.hash,
      }) + '\n',
      'utf-8'
    );
    sendJson(res, 200, method, payload, { 'Cache-Control': 'no-cache' });
    return;
  }

  const notFound = Buffer.from('{"error":"not_found"}\n', 'utf-8');
  sendJson(res, 404, method, notFound, { 'Cache-Control': 'no-cache' });
});

server.listen(PORT, HOST, () => {
  console.log(`[OTA-WORKER] listening on http://${HOST}:${PORT} (${DEVICE}, sha256=${state.hash.slice(0, 12)})`);
  setTimeout(() => {
    refreshFromGitHub().catch(() => {});
  }, 5000);
  setInterval(() => {
    refreshFromGitHub().catch(() => {});
  }, SYNC_INTERVAL_MS).unref();
});
