// node _og/render.cjs  → gera assets/og.jpg (1200x630). Requer Playwright.
const { chromium } = require('playwright'); const path = require('path');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  await p.goto('file://' + path.join(__dirname, 'og.html')); await p.waitForTimeout(300);
  await p.screenshot({ path: path.join(__dirname, '../assets/og.jpg'), type: 'jpeg', quality: 82 }); await b.close(); })();
