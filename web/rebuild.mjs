/*
 * Copyright (c) ALRIGROUP and its affiliates.
 *
 * This code is licensed under the ARGLR - ALRI GROUP LICENSE RESERVED
 * found in the LICENSE file in the root directory of this source tree
 * and at: https://github.com/alrigroup/licenses/tree/main
 */

import { existsSync, writeFileSync, readFileSync, rmSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { resolve, join, dirname } from 'node:path'

const isWin = process.platform === 'win32'
let npmCmd = isWin ? 'npm.cmd' : 'npm'
const nodeBinDir = dirname(process.execPath)

// Discover npm alongside the active node binary or in standard system / ARCORE paths
if (!isWin) {
  const candidatePaths = [
    join(nodeBinDir, 'npm'),
    resolve('../../../arcore/programfiles/npm/bin/npm'),
    resolve('../../../arcore/programfiles/node/bin/npm'),
    '/usr/local/bin/npm',
    '/usr/bin/npm'
  ]
  for (const cand of candidatePaths) {
    if (existsSync(cand)) {
      npmCmd = cand
      break
    }
  }
}

const run = (cmd, args) => {
  const env = { ...process.env }
  if (!isWin) {
    const extraPaths = [
      nodeBinDir,
      resolve('../../../arcore/programfiles/node/bin'),
      resolve('../../../arcore/programfiles/npm/bin')
    ]
    env.PATH = `${extraPaths.join(':')}:${env.PATH || ''}`
  }
  const r = spawnSync(cmd, args, { stdio: 'inherit', shell: isWin, env })
  if (r.status !== 0) process.exit(r.status ?? 1)
}

if (!existsSync('node_modules') || !existsSync('node_modules/.bin/vite')) {
  const installSubcmd = existsSync('package-lock.json') ? 'ci' : 'install'
  run(npmCmd, [installSubcmd, '--no-audit', '--no-fund'])
}
run(npmCmd, ['run', 'build'])

// Copy index.html -> main.arhtml for ARWE unit entry
const dist = resolve('dist')
if (existsSync(join(dist, 'index.html'))) {
  writeFileSync(join(dist, 'main.arhtml'), readFileSync(join(dist, 'index.html')), 'utf-8')
}

// Cleanup: delete node_modules (dist/ is preserved so arwe_build can read it next)
for (let attempts = 0; attempts < 5; attempts++) {
  if (!existsSync('node_modules')) break
  try {
    rmSync('node_modules', { recursive: true, force: true, maxRetries: 5, retryDelay: 200 })
  } catch (e) {}
}
