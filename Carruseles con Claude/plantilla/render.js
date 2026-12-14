// Renderiza un carrusel de Instagram (1080x1350, 4:5) desde carrusel.json.
// Uso: node "Carruseles con Claude/plantilla/render.js" "Carruseles con Claude/Carruseles/<proyecto>"
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const W = 1080, H = 1350;
const ROOT = path.resolve(__dirname, '..', '..');
const ESTILO = path.join(ROOT, 'Reels con Claude', 'Mi estilo');
const url = p => 'file://' + encodeURI(path.resolve(p));

const proyecto = path.resolve(process.argv[2] || '.');
const cfg = JSON.parse(fs.readFileSync(path.join(proyecto, 'carrusel.json'), 'utf8'));
const salida = path.join(proyecto, 'entregable');
fs.mkdirSync(salida, { recursive: true });

const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\n/g, '<br>');

function html(s, i, total) {
  const pos = s.posicion || 'arriba';
  const foto = s.foto ? url(path.join(proyecto, s.foto)) : '';
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Impact2;src:url('${url(path.join(ESTILO, 'tipografias/Impact.ttf'))}')}
@font-face{font-family:Kepler;src:url('${url(path.join(ESTILO, 'tipografias/KeplerStdBoldScnItCapt.otf'))}')}
*{margin:0;padding:0;box-sizing:border-box}
body{width:${W}px;height:${H}px;overflow:hidden;background:${s.fondo || '#111'};position:relative}
.foto{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:${s.encuadre || 'center'}}
.velo{position:absolute;left:0;right:0;height:62%;${pos === 'abajo' ? 'bottom:0;background:linear-gradient(to top,rgba(0,0,0,.55),rgba(0,0,0,0))' : 'top:0;background:linear-gradient(to bottom,rgba(0,0,0,.5),rgba(0,0,0,0))'}}
.txt{position:absolute;left:70px;right:70px;text-align:center;${pos === 'abajo' ? 'bottom:120px' : pos === 'centro' ? 'top:50%;transform:translateY(-50%)' : 'top:110px'};
  text-shadow:6px 8px 6px rgba(0,0,0,.65)}
.t{font-family:Impact2;color:#fff;text-transform:uppercase;font-size:${s.tamTitulo || 120}px;line-height:1}
.a{font-family:Kepler;color:#FDDF0F;font-size:${s.tamAcento || 104}px;line-height:.95;margin-top:-${Math.round((s.tamAcento || 104) * 0.18)}px}
.c{font-family:Kepler;color:#fff;font-size:${s.tamTexto || 58}px;line-height:1.12;margin-top:26px}
.logo{position:absolute;left:50%;transform:translateX(-50%);bottom:${s.logoAbajo ?? 60}px;width:${s.logoAncho || 300}px;filter:drop-shadow(4px 6px 6px rgba(0,0,0,.5))}
.user{position:absolute;bottom:44px;right:56px;font-family:Kepler;color:#fff;font-size:38px;text-shadow:4px 5px 5px rgba(0,0,0,.65)}
.n{position:absolute;top:44px;right:56px;font-family:Kepler;color:#fff;font-size:34px;opacity:.9;text-shadow:3px 4px 4px rgba(0,0,0,.65)}
.swipe{position:absolute;bottom:52px;right:56px;font-family:Kepler;color:#FDDF0F;font-size:48px;text-shadow:4px 5px 5px rgba(0,0,0,.65)}
</style></head><body>
${foto ? `<img class="foto" src="${foto}">` : ''}
${s.titulo || s.acento || s.texto ? `<div class="velo"></div>` : ''}
<div class="txt">
 ${s.titulo ? `<div class="t">${esc(s.titulo)}</div>` : ''}
 ${s.acento ? `<div class="a">${esc(s.acento)}</div>` : ''}
 ${s.texto ? `<div class="c">${esc(s.texto)}</div>` : ''}
</div>
${s.logo ? `<img class="logo" src="${url(path.join(ESTILO, 'logos/Uribe Bakes - logo (fondo transparente).png'))}">` : ''}
${cfg.numerar !== false && i > 0 ? `<div class="n">${i + 1}/${total}</div>` : ''}
${i === 0 && cfg.deslizar !== false ? `<div class="swipe">deslizá →</div>` : ''}
${s.usuario ? `<div class="user">@uribebakes</div>` : ''}
</body></html>`;
}

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  const tmp = path.join(proyecto, '.slide.html');
  for (const [i, s] of cfg.slides.entries()) {
    fs.writeFileSync(tmp, html(s, i, cfg.slides.length));
    await page.goto(url(tmp));
    await page.evaluate(() => document.fonts.ready);
    await page.waitForLoadState('networkidle');
    const out = path.join(salida, `${String(i + 1).padStart(2, '0')}.png`);
    await page.screenshot({ path: out });
    console.log('ok', out);
  }
  fs.unlinkSync(tmp);
  await browser.close();
})();
