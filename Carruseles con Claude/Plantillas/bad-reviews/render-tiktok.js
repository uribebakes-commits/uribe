// node render-tiktok.js → resultados-tiktok/slide-NN.png (1080×1920, todo en foto)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
(async () => {
  const out = path.join(__dirname, 'resultados-tiktok'); fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto('file://' + path.join(__dirname, 'plantilla.html') + '?tiktok');
  await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400);
  const n = await p.locator('.s').count();
  for (let i = 1; i <= n; i++) await p.locator('#s' + i).screenshot({ path: path.join(out, `slide-${String(i).padStart(2, '0')}.png`) });
  await b.close(); console.log('✓', n, 'slides');
})();
