// shots.mjs — take CHAINSPELL's screenshots: serve game/ locally, open each
// ?shot= scene in a real Chromium, wait for window.__shotReady, capture JPEG.
// Fails on any console error or page error.
import { spawn } from 'node:child_process';
import { statSync } from 'node:fs';
import { createRequire } from 'node:module';

// playwright-core lives in the shared racing-build node_modules; resolve it
// through CJS require so NODE_PATH is honoured.
const require = createRequire(import.meta.url);
const { chromium } = require('playwright-core');

const REPO = process.env.REPO ?? '/home/hatch/workspace/makefun/word-game-20261203';
const PORT = 8124;
const SHOTS = [
  { name: 'start', file: '1-start.jpg' },
  { name: 'play', file: '2-play.jpg' },
  { name: 'end', file: '3-end.jpg' },
];

const server = spawn('node', ['serve.ts', '--port', String(PORT)], { cwd: REPO, stdio: 'pipe' });
await new Promise((resolve) => setTimeout(resolve, 800));

const errors = [];
let browser;
try {
  browser = await chromium.launch({
    executablePath: `${process.env.HOME}/workspace/.cache/ms-playwright/chromium_headless_shell-1148/chrome-linux/headless_shell`,
    args: ['--no-sandbox'],
  });
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(`console: ${msg.text()}`);
  });
  page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
  for (const shot of SHOTS) {
    await page.goto(`http://127.0.0.1:${PORT}/?shot=${shot.name}&seed=7`, { waitUntil: 'load' });
    await page.waitForFunction(() => window.__shotReady === true, { timeout: 60000 });
    await page.waitForTimeout(200);
    const path = `${REPO}/screenshots/${shot.file}`;
    await page.screenshot({ path, type: 'jpeg', quality: 85 });
    const size = statSync(path).size;
    console.log(`${shot.file}: ${size} bytes`);
    if (size > 262144) console.log(`  WARNING: over 256 KiB`);
  }
  console.log(errors.length === 0 ? 'no console/page errors' : `ERRORS:\n${errors.join('\n')}`);
} finally {
  await browser?.close();
  server.kill();
}
process.exitCode = errors.length > 0 ? 1 : 0;
