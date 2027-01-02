#!/usr/bin/env node
/*
 * Copyright (c) 2027 ALRIGROUP and its affiliates.
 * Zero-dependency GitHub OTA manifest syncer for un1ca-carbon.alri.dev.
 *
 * By default checks:
 *   https://github.com/alrigroup/un1ca-carbon/releases/latest/download/<device>.json
 * Or set OTA_SOURCE_URL to override (e.g. raw GitHub URL from the ROM repo):
 *   https://raw.githubusercontent.com/alrigroup/un1ca-carbon/main/ota/<device>.json
 *
 * Validates the exact OtaManifestClient.java contract, compares SHA-256 against the local
 * file, and atomically replaces only when changed (so a bad/HTML/404 response can never
 * overwrite a working manifest).
 */

import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const REPO = process.env.OTA_GITHUB_REPO || 'alrigroup/un1ca-carbon';
const SOURCE_URL_OVERRIDE = (process.env.OTA_SOURCE_URL || '').trim();
const OUT_DIR = resolve(process.env.OTA_OUT_DIR || './ota');
const DEVICES = (process.env.OTA_DEVICES || 'dm1q')
  .split(',')
  .map((d) => d.trim())
  .filter(Boolean);

function sha256(buf) {
  return createHash('sha256').update(buf).digest('hex');
}

function resolveSourceUrl(device) {
  if (SOURCE_URL_OVERRIDE) {
    return SOURCE_URL_OVERRIDE.replaceAll('{device}', device);
  }
  return `https://github.com/${REPO}/releases/latest/download/${device}.json`;
}

export function validateManifest(text, expectedDevice) {
  const parsed = JSON.parse(text);
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new Error('Manifest is not a JSON object');
  }
  if (parsed.device !== undefined && parsed.device !== expectedDevice) {
    throw new Error(`Device mismatch: expected "${expectedDevice}", got "${parsed.device}"`);
  }
  if (!Array.isArray(parsed.response)) {
    throw new Error('Manifest missing "response" array');
  }

  for (let i = 0; i < parsed.response.length; i += 1) {
    const entry = parsed.response[i];
    if (!entry || typeof entry !== 'object' || Array.isArray(entry)) {
      throw new Error(`response[${i}] is not a JSON object`);
    }
    if (entry.device !== undefined && entry.device !== '' && entry.device !== expectedDevice) {
      throw new Error(
        `response[${i}].device mismatch: expected "${expectedDevice}", got "${entry.device}"`
      );
    }
    const urls = Array.isArray(entry.urls)
      ? entry.urls.filter((u) => typeof u === 'string' && u.trim().length > 0)
      : [];
    const hasSingleUrl = typeof entry.url === 'string' && entry.url.trim().length > 0;
    if (urls.length === 0 && !hasSingleUrl) {
      throw new Error(`response[${i}] missing non-empty "urls" array or "url" string`);
    }
  }

  return parsed;
}

async function syncDevice(device) {
  const url = resolveSourceUrl(device);
  const targetPath = join(OUT_DIR, `${device}.json`);
  const tmpPath = join(OUT_DIR, `.${device}.json.tmp`);
  const shaPath = join(OUT_DIR, `${device}.json.sha256`);

  let res;
  try {
    res = await fetch(url, {
      redirect: 'follow',
      headers: {
        Accept: 'application/json',
        'User-Agent': 'carbon-un1ca-ota-sync/1.1',
      },
    });
  } catch (err) {
    console.warn(`[OTA] ${device}: fetch failed (${err.message}), keeping local file.`);
    return;
  }

  if (!res.ok) {
    console.warn(`[OTA] ${device}: HTTP ${res.status} from ${url}, keeping local file.`);
    return;
  }

  const rawBuf = Buffer.from(await res.arrayBuffer());
  const rawText = rawBuf.toString('utf-8');

  try {
    validateManifest(rawText, device);
  } catch (err) {
    console.warn(`[OTA] ${device}: invalid manifest (${err.message}), keeping local file.`);
    return;
  }

  const remoteHash = sha256(rawBuf);
  const localHash = existsSync(targetPath) ? sha256(readFileSync(targetPath)) : null;

  if (remoteHash === localHash) {
    console.log(`[OTA] ${device}: up to date (${remoteHash.slice(0, 12)}...).`);
    return;
  }

  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(tmpPath, rawBuf);
  renameSync(tmpPath, targetPath);
  writeFileSync(shaPath, `${remoteHash}  ${device}.json\n`, 'utf-8');

  console.log(
    `[OTA] ${device}: UPDATED (${localHash ? localHash.slice(0, 12) : 'none'} -> ${remoteHash.slice(0, 12)}).`
  );
}

const isDirectRun =
  process.argv[1] && resolve(process.argv[1]) === resolve(new URL(import.meta.url).pathname);

if (isDirectRun) {
  for (const device of DEVICES) {
    await syncDevice(device);
  }
}
