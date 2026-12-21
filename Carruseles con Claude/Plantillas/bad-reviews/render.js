// node render.js → resultados/slide-NN.png (1080×1350) + resultados/hoja.png
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
(async () => {
  const dir = __dirname, out = path.join(dir, 'resultados');
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  await p.goto('file://' + path.join(dir, 'plantilla.html'));
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(400);
  const n = await p.locator('.s').count();
  for (let i = 1; i <= n; i++) {
    const f = path.join(out, `slide-${String(i).padStart(2, '0')}.png`);
    await p.locator('#s' + i).screenshot({ path: f });
    console.log('✓', path.relative(dir, f));
  }
  await b.close();
})();
