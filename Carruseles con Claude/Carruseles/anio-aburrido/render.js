// node render.js           → resultados/slide-NN.png (1080×1350, Instagram)
// node render.js tiktok    → resultados-tiktok/slide-NN.png (1080×1920)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
(async () => {
  const tt = process.argv[2] === 'tiktok', out = path.join(__dirname, tt ? 'resultados-tiktok' : 'resultados');
  fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: tt ? 1920 : 1350 } });
  await p.goto('file://' + path.join(__dirname, 'plantilla.html') + (tt ? '?tiktok' : ''));
  await p.waitForTimeout(400);
  const n = await p.locator('.s').count();
  for (let i = 1; i <= n; i++) await p.locator('#s' + i).screenshot({ path: path.join(out, `slide-${String(i).padStart(2, '0')}.png`) });
  await b.close(); console.log('✓', n, 'slides →', path.basename(out));
})();
