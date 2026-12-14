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
    P.palabra = gigante(q, 'ant', d.palabra, 420, 936, { x: 66, base: 700 }, { color: d.acentoPalabra ? c.acento : c.tx });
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
    3: { tema: 'noche', et: 'EL PLAN', pill: 'EL PLAN', palabra: 'único', def: 'el único puesto de cookies de la feria', gesto: 'brillo', estilo: 'sube', acentoPalabra: true,
      cuerpo: 'Tres días en Cañuelas y 900 cookies congeladas. Pensé que ser el único me iba a hacer destacar.', fecho: 'Y fui el único.' },
    4: { tema: 'lavanda', et: 'LO QUE PASÓ', pill: 'LO QUE PASÓ', palabra: 'calor', def: 'y la gente buscaba algo más barato', gesto: 'halo', estilo: 'enfoque',
      cuerpo: 'Hacía mucho calor. La gente buscaba algo económico para pasar el día, no una cookie gruesa.', fecho: 'Lo que llevé no era lo que buscaban ese día.' },
    5: { tema: 'noche', et: 'EL ERROR', pill: 'EL ERROR', palabra: 'lugar', def: 'no era el producto para ese lugar', gesto: 'subrayado', estilo: 'pista',
      cuerpo: 'Ser el único no alcanza. Tenés que ser lo que la gente busca ahí, ese día y con ese clima.', fecho: 'Único no es lo mismo que adecuado.' },
  };

  const LEC = {
    6: { tema: 'lavanda', numero: 1, estilo: 'enfoque', gesto: 'foco', et: 'EN LA FERIA', pill: 'LECCIÓN 1', palabra: 'mentalidad', def: 'el obstáculo también es información',
      cuerpo: 'Cuando vimos que no vendíamos, cambiamos el menú en el mismo puesto.',
      mal: ['QUEJARSE', 'calor, precio, gente', 'puesto — feria', 'nadie compra cookies con este calor', 'esperar a que cambie el clima'],
      bien: ['ADAPTARSE', 'mismo puesto, otro menú', 'puesto — feria', '¿qué compra alguien con calor?', 'licuados de frutilla y banana · tragos · cookie con helado'],
      fecho: 'Así llegamos al punto de equilibrio.' },
    7: { tema: 'noche', numero: 2, estilo: 'sube', gesto: 'brillo', et: 'DESPUÉS DEL GOLPE', pill: 'LECCIÓN 2', palabra: 'cabeza fría', def: 'no te paralices con el primer fracaso',
      cuerpo: 'La primera vez que algo sale mal dan ganas de dejar todo. Con la cabeza fría ves lo que tenés a mano.',
      mal: ['FRUSTRARSE', 'la primera reacción', 'puesto — feria', 'esto no funciona, levantamos todo', 'la frustración decide por vos'],
      bien: ['BUSCAR', 'sin frustración', 'puesto — feria', '¿qué puerta se abrió con esta?', 'una solución con lo que había en el puesto'],
      fecho: 'Cuando se cierra una puerta, mirá cuál se abrió.' },
  };

  window.CARRUSEL = {
    monta: S.monta({
      1: conFoto('../recursos/f1-freezer.jpg', { pos: [0.5, 0.42], zoom: 1.02, degrade: [[0, 0.55], [0.35, 0.35], [0.6, 0.55], [1, 0.85]] }, portada),
      2: conFoto('../recursos/f2-sobrantes.jpg', { pos: [0.5, 0.5], zoom: 1.0, degrade: [[0, 0.55], [0.4, 0.4], [0.7, 0.6], [1, 0.88]] }, slide2),
      3: conFoto(PUESTO, puesto('noche'), (q) => contexto(q, 3, CTX[3])),
      4: conFoto(PUESTO, puesto('lavanda'), (q) => contexto(q, 4, CTX[4])),
      5: conFoto(PUESTO, puesto('noche'), bisagra),
      6: conFoto(PUESTO, puesto('lavanda'), (q) => S.regla(q, 6, LEC[6])),
      7: conFoto(PUESTO, puesto('noche'), (q) => S.regla(q, 7, LEC[7])),
      8: conFoto(PUESTO, puesto('violeta'), (q) => S.giro(q, { indice: 8, palabras: ['LECCIÓN 3', 'CONTARLO'], l1: 'Todos muestran', l2: 'los logros.', l3: 'Mostrá también', grande: 'los fracasos.', cuerpo: ['Conectan más y te dan credibilidad', 'para cuando te va bien.'] })),
      9: conFoto(PUESTO, puesto('noche'), fijo((q) => S.cta(q, { indice: 9, kw: 'FERIA', pre: 'y contame la tuya:', foto: '../recursos/f4-cartel.jpg', fotoPos: '50% 30%', seg: ' ', items: [
        { ic: 'reel', titulo: 'Qué salió mal', sub: 'lo que no esperabas' },
        { ic: 'checklist', titulo: 'Qué hiciste', sub: 'en el momento' },
        { ic: 'diamante', titulo: 'Qué aprendiste', sub: 'lo que te llevaste' },
      ] }))),
    }),
  };
})();
