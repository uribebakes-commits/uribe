// node render.js           → resultados/slide-NN.png (1080×1350, Instagram) + capas/ + videos.json (para videos.py)
// node render.js tiktok    → resultados-tiktok/slide-NN.png (1080×1920, todo en foto)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
(async () => {
  const tt = process.argv[2] === 'tiktok', out = path.join(__dirname, tt ? 'resultados-tiktok' : 'resultados');
  fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(path.join(out, 'capas'), { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: tt ? 1920 : 1350 } });
  await p.goto('file://' + path.join(__dirname, 'plantilla.html') + (tt ? '?tiktok' : ''));
  await p.waitForTimeout(400);
  const n = await p.locator('.s').count();
  const nom = (i) => `slide-${String(i).padStart(2, '0')}.png`;
  for (let i = 1; i <= n; i++) await p.locator('#s' + i).screenshot({ path: path.join(out, nom(i)) });
  if (tt) fs.rmSync(path.join(out, 'capas'), { recursive: true });
  else {
    fs.writeFileSync(path.join(out, 'videos.json'), JSON.stringify(await p.evaluate(() => window.VIDEOS)));
    await p.addStyleTag({ content: '.foto,.falta{display:none!important} body,.s{background:transparent!important}' });
    for (let i = 1; i <= n; i++) await p.locator('#s' + i).screenshot({ path: path.join(out, 'capas', nom(i)), omitBackground: true });
  }
  await b.close(); console.log('✓', n, 'slides →', path.basename(out));
})();
