// Render index.html to entry.png (1024x1024) with headless Chromium via playwright-core.
// Run: node render.mjs   (uses the playwright-core install in ../space-game/tools-shots)
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { statSync } from 'node:fs';

const here = dirname(fileURLToPath(import.meta.url));
const require = createRequire(join(here, '../space-game/tools-shots/package.json'));
const { chromium } = require('playwright-core');

const browser = await chromium.launch({
  executablePath: '/opt/meta-chromium/chrome',
  args: ['--no-sandbox', '--disable-gpu', '--force-device-scale-factor=1',
         '--disable-features=LocalNetworkAccessChecks,BlockInsecurePrivateNetworkRequests',
         '--allow-file-access-from-files', '--disable-web-security',
         '--hatch-webgl-allowed-domains-file=/tmp/webgl-policy.txt',
         '--hatch-webgl-allowed-domains-sha256=8097045f0459c96c4cdc76e3a1af4e0f43f640b4b59c43d6db35e3641c0264c6'],
});
const page = await browser.newPage({ viewport: { width: 1024, height: 1024 }, deviceScaleFactor: 1 });
await page.goto('file://' + join(here, 'index.html'));
await page.waitForTimeout(600);
const out = join(here, 'entry.png');
await page.screenshot({ path: out, type: 'png' });
await browser.close();
console.log('wrote', out, statSync(out).size, 'bytes');
