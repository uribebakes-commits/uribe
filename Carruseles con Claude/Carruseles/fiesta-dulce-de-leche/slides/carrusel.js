// carrusel.js · "Llevé 900 cookies a la Fiesta del Dulce de Leche" · 9 slides · @uribebakes
// Slides 1 y 2: una foto distinta cada uno (nítida). Slides 3-9: la misma foto del puesto, desenfocada, con el tinte del tema.
(function () {
  const M = window.MOTOR, V = window.V, S = window.S;
  const { tf, pone, linea, gigante } = V;

  // ---------- fotos de fondo: se pintan dentro del lienzo del fondo (determinista, antes de la escena) ----------
  const carga = (src) => new Promise((ok, mal) => { const i = new Image(); i.onload = () => ok(i); i.onerror = mal; i.src = src; });
  const TINTE = { noche: 'rgba(30,19,13,.80)', lavanda: 'rgba(245,238,227,.86)', violeta: 'rgba(199,161,101,.88)' };
  let FOTO = null; // { img, blur, tinte, pos:[x,y], degrade }
  const fondoBase = V.fondo;
  V.fondo = function (q, t, semilla) {
    const c = fondoBase(q, t, semilla);
    if (!FOTO) return c;
    const cv = q.querySelector('canvas.capa'), g = cv.getContext('2d'), im = FOTO.img;
    const k = Math.max(M.W / im.width, M.H / im.height) * (FOTO.zoom || 1.06);
    const w = im.width * k, h = im.height * k, [px, py] = FOTO.pos || [0.5, 0.5];
    g.save(); g.filter = FOTO.blur ? `blur(${FOTO.blur}px)` : 'none';
    g.drawImage(im, (M.W - w) * px, (M.H - h) * py, w, h); g.restore();
    if (FOTO.tinte) { g.fillStyle = FOTO.tinte; g.fillRect(0, 0, M.W, M.H); }
    if (FOTO.degrade) { // oscurece arriba y abajo para leer el texto sobre la foto nítida
      const gr = g.createLinearGradient(0, 0, 0, M.H);
      FOTO.degrade.forEach(([p, a]) => gr.addColorStop(p, `rgba(20,12,8,${a})`));
      g.fillStyle = gr; g.fillRect(0, 0, M.W, M.H);
    }
    g.fillStyle = t === 'lavanda' ? 'rgba(154,114,50,.07)' : 'rgba(255,248,238,.05)'; // la rejilla de la marca, por encima de la foto
    for (let x = 0; x <= M.W; x += 60) g.fillRect(x, 0, 1, M.H);
    for (let y = 15; y <= M.H; y += 60) g.fillRect(0, y, M.W, 1);
    return c;
  };
  const conFoto = (src, o, fn) => async (q) => { FOTO = Object.assign({ img: await carga(src) }, o); return fn(q); };
  const PUESTO = '../recursos/f3-puesto.jpg';
  const puesto = (tema) => ({ blur: 14, tinte: TINTE[tema], pos: [0.5, 0.45] });
  const SOMBRA = '6px 8px 6px rgba(0,0,0,.65)';
  V.cab = () => {}; V.pie = () => {}; // sin el texto chico de arriba y de abajo
  // textos fijos desde el primer cuadro: sin entradas, sin tecleo, sin brillos ni subrayados; se mueven solo los fondos
  V.revela = () => {}; V.entrada = () => ({ a: 1, b: 0, x: 0, y: 0 });
  V.escribe = (el, full, t, t0) => { if (el.textContent !== full) el.textContent = full; return t0; };
  V.brillo = () => ({ at() {} }); V.subrayado = () => ({ at() {} });
  const slideBase = M.slide; M.slide = (o) => slideBase(Object.assign({}, o, { golpes: [] })); // sin efectos: solo la música
  const fijo = (fn) => async (q) => { await fn(q); const s0 = window.seek; window.seek = (t) => s0(0); }; // congela un slide del motor en su reposo

  // ---------- 01 · portada (video: la mano agarrando las cookies congeladas): "Llevé 900 cookies a una feria y pasó lo que menos esperaba." ----------
  // el video es una secuencia de fotos (recursos/v1/000-215.jpg, 7,2 s a 30 fps); el último 0,75 s funde de vuelta al primer cuadro para que el loop cierre
  const NV = 216, FUNDE = 7.2;
  async function portada(q) {
    const imgs = await Promise.all(Array.from({ length: NV }, (_, i) => carga(`../recursos/v1/${String(i).padStart(3, '0')}.jpg`)));
    const c = V.fondo(q, 'noche', 11); c.tema = 'noche';
    const vcv = M.el(q, 'canvas', 'capa'); vcv.width = M.W; vcv.height = M.H; q.firstChild.after(vcv);
    const vg = vcv.getContext('2d'); let ultimo = '';
    const capa = () => { const gr = vg.createLinearGradient(0, 0, 0, M.H);
      [[0, 0.6], [0.3, 0.3], [0.55, 0.45], [1, 0.88]].forEach(([p, a]) => gr.addColorStop(p, `rgba(20,12,8,${a})`)); vg.fillStyle = gr; vg.fillRect(0, 0, M.W, M.H); };
    const video = (t) => {
      let i = Math.min(NV - 1, Math.floor(t * 30 + 1e-6)), u = 0;
      if (t >= FUNDE) { i = NV - 1; u = Math.min(1, M.inOutC(M.seg(t, FUNDE, 7.95))); }
      const k = i + ':' + u.toFixed(3); if (k === ultimo) return; ultimo = k;
      vg.globalAlpha = 1; vg.drawImage(imgs[i], 0, 0, M.W, M.H);
      if (u > 0) { vg.globalAlpha = u; vg.drawImage(imgs[0], 0, 0, M.W, M.H); vg.globalAlpha = 1; }
      capa();
    };
    const P = {};
    P.l1 = linea(q, 'raj', 'Llevé', { x: 72, base: 330, fs: 96 }, { color: c.tx, textShadow: SOMBRA });
    P.big = gigante(q, 'ant', '900', 560, 936, { x: 60, base: 780 }, { color: c.acento });
    const ch = V.cap(parseFloat(P.big.style.fontSize));
    M.coloca(P.l1, { x: 72, base: 780 - ch - 50 });
    P.l3 = linea(q, 'raj', 'cookies a una feria', { x: 72, base: 880, fs: 92 }, { color: c.tx, textShadow: SOMBRA });
    M.encaja(P.l3, 936);
    P.l4 = linea(q, 'raj', 'y pasó lo que', { x: 72, base: 1060, fs: 84 }, { color: c.tx, textShadow: SOMBRA });
    P.l5 = linea(q, 'raj', 'menos esperaba.', { x: 72, base: 1150, fs: 84 }, { color: c.acento, textShadow: SOMBRA });
    const esc = V.escena(q, { tema: 'noche', dur: 8, semilla: 1, orbes: 0, bokeh: 0,
      halos: [{ t: 1.9, dur: 1.8, x: 60 + P.big.offsetWidth / 2, y: 780 - ch / 2, r: 520, col: '253,223,15', a: 0.18 }] });
    const brillo = V.brillo(P.big, 'rgba(255,255,255,.9)');
    P.w1 = V.partir(P.l1, 'word'); P.ch = V.partir(P.big, 'char'); P.w3 = V.partir(P.l3, 'word'); P.w4 = V.partir(P.l4, 'word'); P.w5 = V.partir(P.l5, 'word');
    esc.alFrente();
    window.seek = (t) => {
      video(t); esc.dibuja(t);
      V.revela(P.w1, t, { a: 0.5, paso: 0.07, estilo: 'sube', blur: 14, y: 26 });
      V.revela(P.ch, t, { a: 0.85, paso: 0.12, dur: 1.1, estilo: 'sube', blur: 22, y: 60 });
      brillo.at(t, 2.0, 1.2);
      V.revela(P.w3, t, { a: 1.5, paso: 0.06, estilo: 'sube', blur: 12, y: 22 });
      V.revela(P.w4, t, { a: 3.0, paso: 0.09, estilo: 'enfoque', blur: 18 });
      V.revela(P.w5, t, { a: 3.5, paso: 0.12, dur: 1.0, estilo: 'enfoque', blur: 22 });
      return true;
    };
    M.slide({ indice: 1, duracion: 8, golpes: [
      { t: 0.5, tipo: 'barrido', que: 'entra Llevé' }, { t: 1.0, tipo: 'barrido', que: 'entra 900' }, { t: 2.0, tipo: 'brillo', que: 'brillo en 900' },
      { t: 3.0, tipo: 'barrido', que: 'y pasó lo que', ganancia: 0.6 }, { t: 3.5, tipo: 'campana', que: 'menos esperaba', ganancia: 0.8 },
    ] });
  }

  // ---------- 02 · suspenso (foto: la caja de cookies que volvió): el contador baja de 900 a 700 ----------
  function slide2(q) {
    const c = V.fondo(q, 'noche', 12); c.tema = 'noche'; V.cab(q, c);
    const P = {};
    P.fui = linea(q, 'raj', 'Fui con 900 cookies.', { x: 72, base: 230, fs: 64 }, { color: c.tx, textShadow: SOMBRA });
    P.top = linea(q, 'raj', 'Volví con', { x: 72, base: 300, fs: 96 }, { color: c.tx, textShadow: SOMBRA });
    P.num = gigante(q, 'ant', '700', 600, 936, { x: 60, base: 820 }, { color: c.tx, textShadow: SOMBRA });
    const ch = V.cap(parseFloat(P.num.style.fontSize));
    M.coloca(P.top, { x: 72, base: 820 - ch - 50 }); M.coloca(P.fui, { x: 72, base: 820 - ch - 50 - 120 });
    P.mid = linea(q, 'raj', 'cookies sin vender.', { x: 72, base: 922, fs: 92 }, { color: c.tx, textShadow: SOMBRA });
    M.encaja(P.mid, 936);
    P.body = linea(q, 'raj6', 'Vendí 200. Fue una decepción enorme.', { x: 72, base: 1010, fs: 46 }, { color: c.tx, textShadow: SOMBRA });
    P.fecho = M.el(q, 'div', 'barra', 'Lo que hicimos en el medio, sí funcionó.', { top: '1100px', background: c.acento, color: c.acentoTx });
    V.pie(q, c);
    const esc = V.escena(q, { tema: 'noche', dur: 6, semilla: 2, orbes: 0, bokeh: 4,
      halos: [{ t: 2.6, dur: 1.6, x: 60 + P.num.offsetWidth / 2, y: 820 - ch / 2, r: 480, col: '255,244,220', a: 0.16 }] });
    const sub = V.subrayado(q, P.num, c.acento, 7, 9);
    P.wFui = V.partir(P.fui, 'word'); P.wTop = V.partir(P.top, 'word'); P.wMid = V.partir(P.mid, 'word'); P.wBody = V.partir(P.body, 'word');
    esc.alFrente();
    window.seek = (t) => {
      esc.dibuja(t);
      V.revela(P.wFui, t, { a: 0.4, paso: 0.05, estilo: 'sube', blur: 12, y: 20 });
      V.revela(P.wTop, t, { a: 0.6, paso: 0.07, estilo: 'sube', blur: 14, y: 26 });
      V.revela([P.num], t, { a: 0.8, dur: 0.9, estilo: 'enfoque', blur: 24 });
      // el contador: 900 → 700 entre 1,0 y 2,5 s (de a 10), después queda en 700
      const v = 700;
      if (P.num.textContent !== String(v)) P.num.textContent = String(v);
      
      sub.at(t, 2.5, 0.6, 0.9, 0.55);
      V.revela(P.wMid, t, { a: 2.7, paso: 0.05, estilo: 'sube', blur: 12, y: 20 });
      V.revela(P.wBody, t, { a: 3.2, paso: 0.05, estilo: 'enfoque', blur: 14 });
      V.revela([P.fecho], t, { a: 4.2, dur: 0.9, estilo: 'lado', x: 46, blur: 12 });
      return true;
    };
    M.slide({ indice: 2, duracion: 6, golpes: [
      { t: 0.5, tipo: 'barrido', que: 'entra Volví con' }, { t: 1.0, tipo: 'tecla', que: 'baja el contador' }, { t: 1.5, tipo: 'tecla', que: 'baja', ganancia: 0.7 },
      { t: 2.0, tipo: 'tecla', que: 'baja', ganancia: 0.7 }, { t: 2.5, tipo: 'barrido', que: 'subrayado en 700' }, { t: 3.0, tipo: 'campana', que: 'luz detrás', ganancia: 0.6 },
      { t: 4.5, tipo: 'clic', que: 'entra la barra', ganancia: 0.5 },
    ] });
  }

  // ---------- 03-05 · contexto: píldora · palabra gigante · definición · cuerpo · barra (sobre la foto del puesto) ----------
  function contexto(q, n, d) {
    const c = V.fondo(q, d.tema, n); c.tema = d.tema; V.cab(q, c, 'URIBE BAKES', d.et);
    const P = {};
    P.pill = V.pildora(q, d.pill, 72, 170, c.acento, c.acentoTx, -4);
    P.palabra = gigante(q, 'ant', d.palabra, d.tamPalabra || 420, 936, { x: 66, base: 700 }, { color: d.acentoPalabra ? c.acento : c.tx });
    if (d.sobre) { const chP = V.cap(parseFloat(P.palabra.style.fontSize)); P.sobre = linea(q, 'raj', d.sobre, { x: 72, base: 700 - chP - 78, fs: 72 }, { color: c.tx }); M.encaja(P.sobre, 936); }
    P.def = linea(q, 'raj', d.def, { x: 72, base: 792, fs: 60 }, { color: c.mudo });
    M.encaja(P.def, 936);
    P.cuerpo = V.bloque(q, 'raj6', d.cuerpo, 72, 850, 920, { color: c.tx, fontSize: '48px' });
    P.fecho = M.el(q, 'div', 'barra', d.fecho, { top: '1110px', background: c.acento, color: c.acentoTx, fontSize: '42px' });
    V.pie(q, c);
    const g0 = 1.6, extra = S.escenaGesto(d.gesto, g0, P.palabra, c);
    const esc = V.escena(q, Object.assign({ tema: d.tema, dur: 6, semilla: n * 3, orbes: 1, bokeh: 6,
      fondo: [{ t: 'numero', txt: String(n).padStart(2, '0'), fs: 520, x: 640, y: 120, blur: 1.5, prof: 0.4, a: d.tema === 'noche' ? 0.12 : 0.14, lw: 4 }],
      frente: [{ t: 'rayo', size: 170, x: 1000, y: 1215, blur: 30, prof: 1.1, a: 0.4 }] }, extra));
    const gesto = S.gesto(q, d.gesto, P.palabra, c, esc);
    P.pch = V.partir(P.palabra, 'char'); P.wDef = V.partir(P.def, 'word'); P.wCuerpo = V.partir(P.cuerpo, 'word');
    esc.alFrente();
    window.seek = (t) => {
      esc.dibuja(t);
      P.pill.dibuja(V.entrada(t, 0.5, 0.9, { x: -34, blur: 10 }));
      V.revela(P.pch, t, { a: 0.6, paso: 0.06, dur: 1.0, estilo: d.estilo || 'sube', blur: 20, y: 50 });
      gesto(t, g0);
      V.revela(P.wDef, t, { a: 1.3, paso: 0.05, estilo: 'sube', blur: 12, y: 20 });
      V.revela(P.wCuerpo, t, { a: 2.0, clave: (p) => p._linea, paso: 0.16, dur: 0.9, estilo: 'enfoque', blur: 16 });
      V.revela([P.fecho], t, { a: 3.8, dur: 0.9, estilo: 'lado', x: 46, blur: 12 });
      return true;
    };
    M.slide({ indice: n, duracion: 6, golpes: [
      { t: 0.5, tipo: 'barrido', que: 'entra la píldora', ganancia: 0.6 }, { t: 1.0, tipo: 'barrido', que: 'entra la palabra' },
      { t: 2.0, tipo: { brillo: 'brillo', halo: 'campana', subrayado: 'barrido', foco: 'barrido' }[d.gesto], que: 'gesto', ganancia: 0.8 },
      { t: 2.5, tipo: 'clic', que: 'cuerpo', ganancia: 0.4 }, { t: 4.0, tipo: 'clic', que: 'entra la barra', ganancia: 0.5 },
    ] });
  }

  // ---------- 05 · bisagra: "Pero no todo es malo." · ¿QUÉ APRENDÍ? · 3 lecciones ----------
  function bisagra(q) {
    const c = V.fondo(q, 'noche', 5); c.tema = 'noche';
    const P = {};
    P.l1 = linea(q, 'raj', 'Pero no todo es malo.', { x: 72, base: 300, fs: 88 }, { color: c.tx });
    M.encaja(P.l1, 936);
    P.b1 = gigante(q, 'ant', '¿QUÉ', 330, 936, { x: 66, base: 640 }, { color: c.acento });
    P.b2 = gigante(q, 'ant', 'APRENDÍ?', 330, 936, { x: 66, base: 940 }, { color: c.acento });
    P.l3 = linea(q, 'raj', '3 lecciones', { x: 72, base: 1050, fs: 84 }, { color: c.tx });
    P.pills = ['Mentalidad', 'Cabeza fría', 'Contarlo'].map((n, i) => {
      const e = M.el(q, 'div', 'abs', null, { left: (72 + i * 316) + 'px', top: '1100px', width: '296px', height: '78px', display: 'flex', background: 'rgba(255,248,238,.08)', border: '1px solid rgba(255,248,238,.16)', borderRadius: '14px', overflow: 'hidden' });
      M.el(e, 'div', null, String(i + 1), { width: '70px', display: 'grid', placeItems: 'center', background: c.acento, color: c.acentoTx, font: '400 44px/1 Anton, sans-serif' });
      M.el(e, 'div', null, n, { display: 'flex', alignItems: 'center', paddingLeft: '18px', color: c.tx, font: '700 36px/1 Rajdhani, sans-serif', whiteSpace: 'nowrap' });
      return e;
    });
    const esc = V.escena(q, { tema: 'noche', dur: 6, semilla: 15, orbes: 1, bokeh: 6,
      halos: [{ t: 1.5, dur: 2.0, x: 540, y: 700, r: 600, col: '253,223,15', a: 0.16 }], focos: [{ t: 3.5, dur: 1.6, b: 8 }] });
    esc.alFrente();
    window.seek = (t) => { esc.dibuja(t); return true; };
    M.slide({ indice: 5, duracion: 6, golpes: [] });
  }

  const CTX = {
    3: { tema: 'noche', et: 'EL PLAN', pill: 'EL PLAN', palabra: 'único', sobre: 'Me dio confianza ser el', tamPalabra: 360, def: 'puesto en la Fiesta del Dulce de Leche', gesto: 'brillo', estilo: 'sube', acentoPalabra: true,
      cuerpo: 'Fueron tres días y llevé 900 cookies congeladas. Pensé que ser el único me iba a hacer destacar.', fecho: 'Y no fue así.' },
    4: { tema: 'lavanda', et: 'LO QUE PASÓ', pill: 'LO QUE PASÓ', palabra: 'calor', def: 'y la gente buscaba algo más barato', gesto: 'halo', estilo: 'enfoque',
      cuerpo: 'Hacía mucho calor. La gente buscaba algo económico para pasar el día, no una cookie gruesa.', fecho: 'Lo que llevé no era lo que buscaban ese día.' },
    5: { tema: 'noche', et: 'EL ERROR', pill: 'EL ERROR', palabra: 'lugar', def: 'no era el producto para ese lugar', gesto: 'subrayado', estilo: 'pista',
      cuerpo: 'Ser el único no alcanza. Tenés que ser lo que la gente busca ahí, ese día y con ese clima.', fecho: 'Único no es lo mismo que adecuado.' },
  };

  // ---------- 06-08 · lecciones: píldora · palabra · definición · una prueba propia de la feria · barra ----------
  const caja = (q, x, y, w, h, st) => M.el(q, 'div', 'abs', null, Object.assign({ left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px', borderRadius: '18px', overflow: 'hidden' }, st || {}));
  const txt = (padre, cls, t, st) => M.el(padre, 'div', cls, t, Object.assign({ position: 'absolute' }, st));
  const check = (padre, x, y, ok, col, fg) => M.el(padre, 'div', null, ok ? '✓' : '✕', { position: 'absolute', left: x + 'px', top: y + 'px', width: '52px', height: '52px', borderRadius: '50%', display: 'grid', placeItems: 'center',
    background: ok ? col : 'transparent', border: ok ? 'none' : `3px solid ${fg}`, color: ok ? V.C.noche : fg, font: '700 30px/1 "JetBrains Mono", monospace' });
  function leccion(q, n, d) {
    const c = V.fondo(q, d.tema, n); c.tema = d.tema;
    V.pildora(q, d.pill, 72, 150, c.acento, c.acentoTx, -4);
    const pal = gigante(q, 'ant', d.palabra, 250, 936, { x: 66, base: 450 }, { color: c.tx });
    linea(q, 'raj', d.def, { x: 72, base: 528, fs: 52 }, { color: c.mudo });
    d.prueba(q, c);
    M.el(q, 'div', 'barra', d.fecho, { top: '1150px', background: c.acento, color: c.acentoTx, fontSize: '42px' });
    const esc = V.escena(q, Object.assign({ tema: d.tema, dur: 6, semilla: n * 3, orbes: 1, bokeh: 5,
      fondo: [{ t: 'numero', txt: String(d.numero).padStart(2, '0'), fs: 420, x: 700, y: 90, blur: 1.5, prof: 0.4, a: d.tema === 'noche' ? 0.12 : 0.14, lw: 4 }] }, S.escenaGesto(d.gesto, 1.6, pal, c)));
    esc.alFrente();
    window.seek = (t) => { esc.dibuja(t); return true; };
    M.slide({ indice: n, duracion: 6, golpes: [] });
  }

  const LEC = {
    // lección 1: el cartel real del puesto + lo que sumamos al menú
    6: { tema: 'lavanda', numero: 1, gesto: 'halo', pill: 'LECCIÓN 1', palabra: 'mentalidad', def: 'el obstáculo también es información',
      fecho: 'Así llegamos al punto de equilibrio.',
      prueba: (q, c) => {
        const k = caja(q, 72, 580, 936, 530, { background: V.C.noche, boxShadow: '0 30px 60px -28px rgba(30,19,13,.7)' });
        const f = M.el(k, 'img', null, null, { position: 'absolute', left: '0', top: '0', width: '400px', height: '530px', objectFit: 'cover', objectPosition: '30% 50%' }); f.src = '../recursos/f5-pizarra.jpg';
        txt(k, 'mono', 'EL CARTEL DEL PUESTO', { left: '440px', top: '36px', fontSize: '22px', color: 'rgba(255,248,238,.6)', fontWeight: 700 });
        ['Cuando no vendíamos,', 'sumamos lo que', 'la gente buscaba:'].forEach((l, i) =>
          txt(k, 'raj', l, { left: '440px', top: (82 + i * 48) + 'px', fontSize: '42px', color: V.C.claro, whiteSpace: 'nowrap' }));
        ['Licuados de frutilla', 'y banana', 'Tragos', 'Cookies con helado'].forEach((it, i) => {
          const y = [262, 306, 374, 442][i];
          if (i !== 1) check(k, 440, y - 6, true, V.C.oro, V.C.claro);
          txt(k, 'raj', it, { left: '510px', top: y + 'px', fontSize: '40px', color: V.C.claro, whiteSpace: 'nowrap' });
        });
      } },
    // lección 2: la primera reacción contra la cabeza fría
    7: { tema: 'noche', numero: 2, gesto: 'foco', pill: 'LECCIÓN 2', palabra: 'cabeza fría', def: 'no te paralices con el primer fracaso',
      fecho: 'Cuando se cierra una puerta, mirá cuál se abrió.',
      prueba: (q, c) => {
        [[false, 'LA PRIMERA REACCIÓN', 'Frustrarme y querer', 'levantar todo.'], [true, 'CON LA CABEZA FRÍA', 'Buscar qué tenía a mano', 'y aplicar rápido.']].forEach(([ok, et, a, b], i) => {
          const k = caja(q, 72, 590 + i * 270, 936, 240, ok ? { background: 'rgba(253,223,15,.10)', border: `2px solid ${c.acento}` } : { background: 'rgba(255,248,238,.06)', border: '1px solid rgba(255,248,238,.16)' });
          check(k, 36, 36, ok, c.acento, 'rgba(255,248,238,.75)');
          txt(k, 'mono', et, { left: '110px', top: '50px', fontSize: '24px', color: ok ? c.acento : c.mudo, fontWeight: 700 });
          txt(k, 'raj', a, { left: '110px', top: '100px', fontSize: '50px', color: ok ? c.tx : c.mudo, whiteSpace: 'nowrap' });
          txt(k, 'raj', b, { left: '110px', top: '158px', fontSize: '50px', color: ok ? c.tx : c.mudo, whiteSpace: 'nowrap' });
        });
      } },
    // lección 3: lo que se muestra y lo que también hay que mostrar, como dos posteos
    8: { tema: 'violeta', numero: 3, gesto: 'halo', pill: 'LECCIÓN 3', palabra: 'contarlo', def: 'mostrá los fracasos, no solo los logros',
      fecho: 'Contar cuando te va mal no tiene nada de malo.',
      prueba: (q, c) => {
        [['LO QUE SE MUESTRA', ['El puesto', 'armado'], '../recursos/f3-puesto.jpg', '50% 40%', false],
         ['LO QUE TAMBIÉN HAY QUE MOSTRAR', ['700 cookies', 'que volvieron'], '../recursos/f2-sobrantes.jpg', '50% 50%', false],
         ['CUANDO CONTÉ UN FRACASO', ['+1,1 M', 'de views'], '../recursos/f6-video.jpg', '50% 45%', true]].forEach(([et, tt, src, pos, dest], i) => {
          const k = caja(q, 72 + i * 320, 572, 296, 452, { background: dest ? V.C.noche : V.C.claro, boxShadow: '0 26px 50px -26px rgba(30,19,13,.75)' });
          const f = M.el(k, 'img', null, null, { position: 'absolute', left: '0', top: '0', width: '296px', height: '270px', objectFit: 'cover', objectPosition: pos }); f.src = src;
          const e = txt(k, 'mono', et, { left: '20px', top: '288px', width: '256px', fontSize: '15px', lineHeight: '1.35', color: dest ? 'rgba(255,248,238,.65)' : 'rgba(42,26,16,.6)', fontWeight: 700, whiteSpace: 'normal' });
          tt.forEach((l, j) => txt(k, 'raj', l, { left: '20px', top: (346 + j * 42) + 'px', fontSize: dest && j === 0 ? '40px' : '34px', color: dest ? V.C.claro : V.C.tinta, whiteSpace: 'nowrap' }));
        });
        let x = 72;
        ['Conecta más', 'Da credibilidad', 'Te acompañan'].forEach((t) => {
          const e = M.el(q, 'div', 'abs raj', t, { left: x + 'px', top: '1046px', height: '72px', padding: '0 26px', display: 'flex', alignItems: 'center', borderRadius: '38px', border: `2px solid ${V.C.tinta}`, color: V.C.tinta, fontSize: '36px', whiteSpace: 'nowrap' });
          x += e.offsetWidth + 18;
        });
      } },
  };


  // ---------- 09 · cierre minimalista: resumen en una frase + las 3 lecciones + seguinos ----------
  function cierre(q) {
    const c = V.fondo(q, 'noche', 9); c.tema = 'noche';
    linea(q, 'raj', 'Una feria que salió mal', { x: 72, base: 250, fs: 76 }, { color: c.tx });
    linea(q, 'raj', 'y tres cosas que aprendí:', { x: 72, base: 340, fs: 76 }, { color: c.mudo });
    [['Mentalidad', 'el obstáculo también es información'], ['Cabeza fría', 'no te paralices con el primer fracaso'], ['Contarlo', 'mostrá los fracasos, no solo los logros']].forEach(([t, d], i) => {
      const y = 420 + i * 150;
      M.el(q, 'div', 'abs', null, { left: '72px', top: y + 'px', width: '936px', height: '1px', background: 'rgba(255,248,238,.18)' });
      M.el(q, 'div', 'abs', String(i + 1), { left: '72px', top: (y + 26) + 'px', width: '96px', color: c.acento, font: '400 100px/1 Anton, sans-serif' });
      M.el(q, 'div', 'abs raj', t, { left: '190px', top: (y + 26) + 'px', color: c.tx, fontSize: '54px', lineHeight: '1', whiteSpace: 'nowrap' });
      M.el(q, 'div', 'abs raj', d, { left: '190px', top: (y + 88) + 'px', color: c.mudo, fontSize: '36px', lineHeight: '1', whiteSpace: 'nowrap' });
    });
    M.el(q, 'div', 'abs', null, { left: '72px', top: '870px', width: '936px', height: '1px', background: 'rgba(255,248,238,.18)' });
    const k = M.el(q, 'div', 'abs', null, { left: '72px', top: '940px', width: '936px', height: '210px', borderRadius: '24px', background: V.C.claro, boxShadow: '0 30px 60px -28px rgba(0,0,0,.6)', overflow: 'hidden' });
    const lg = M.el(k, 'img', null, null, { position: 'absolute', left: '28px', top: '25px', width: '160px', height: '160px', borderRadius: '50%', objectFit: 'cover', background: '#fff', border: '2px solid rgba(42,26,16,.12)' }); lg.src = '../recursos/logo.png';
    M.el(k, 'div', 'abs raj', 'Seguinos para más historias reales', { left: '220px', top: '40px', color: 'rgba(42,26,16,.7)', fontSize: '36px', lineHeight: '1', whiteSpace: 'nowrap' });
    M.el(k, 'div', 'abs', '@uribebakes', { left: '216px', top: '92px', color: V.C.tinta, font: '400 92px/1 Anton, sans-serif', whiteSpace: 'nowrap' });
    const esc = V.escena(q, { tema: 'noche', dur: 6, semilla: 27, orbes: 1, bokeh: 5 });
    esc.alFrente();
    window.seek = (t) => { esc.dibuja(t); return true; };
    M.slide({ indice: 9, duracion: 6, golpes: [] });
  }

  window.CARRUSEL = {
    monta: S.monta({
      1: conFoto('../recursos/f1-freezer.jpg', { pos: [0.5, 0.42], zoom: 1.02, degrade: [[0, 0.55], [0.35, 0.35], [0.6, 0.55], [1, 0.85]] }, portada),
      2: conFoto('../recursos/f2-sobrantes.jpg', { pos: [0.5, 0.5], zoom: 1.0, degrade: [[0, 0.55], [0.4, 0.4], [0.7, 0.6], [1, 0.88]] }, slide2),
      3: conFoto(PUESTO, puesto('noche'), (q) => contexto(q, 3, CTX[3])),
      4: conFoto(PUESTO, puesto('lavanda'), (q) => contexto(q, 4, CTX[4])),
      5: conFoto(PUESTO, puesto('noche'), bisagra),
      6: conFoto(PUESTO, puesto('lavanda'), (q) => leccion(q, 6, LEC[6])),
      7: conFoto(PUESTO, puesto('noche'), (q) => leccion(q, 7, LEC[7])),
      8: conFoto(PUESTO, puesto('violeta'), (q) => leccion(q, 8, LEC[8])),
      9: conFoto(PUESTO, puesto('noche'), cierre),
    }),
  };
})();
