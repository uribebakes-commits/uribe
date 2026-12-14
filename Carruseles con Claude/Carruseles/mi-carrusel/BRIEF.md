# BRIEF · Tu primer carrusel animado con Claude Code

## 1. Estrategia
- **Qué queremos que haga la persona:** guardar → **formato:** Pasos (5, cada uno necesita el anterior).
- **Para quién:** editores que vienen de After Effects y nunca programaron.
- **Sentimiento en una palabra:** seguro ("esto lo puedo hacer yo").
- **La frase única que defiende el carrusel:** "No necesitás programar para animar con Claude Code: necesitás dirigir, y eso ya lo sabés hacer en After."
- **Prueba del tema:** sí. Un editor lo guarda para cuando lo intente y se lo manda a otro editor. Se va a seguir buscando dentro de un año.
- **Asumido** (no preguntado):
  - Cuenta y marca: @uribebakes con `MARCA.md` de la carpeta (Impact alta, Kepler para frases, JetBrains Mono solo en terminales y rótulos de código; chocolate, crema, dorado `#C7A165` y amarillo `#FDDF0F`). El símbolo de cabecera es una cookie en vez del rayo de la skill.
  - Portada tipográfica, sin imágenes generadas (sin Higgsfield). La única foto es la de producto en el CTA (`recursos/portada.jpg`).
  - Voz rioplatense (vos), como pide `MARCA.md`.
  - Música: Synthwave 80s de la skill (semilla #8492, 120 BPM).
  - 9 slides: portada, promesa, 5 pasos, giro y llamada.

## 2. Estructura
| # | Posición | Qué hace | Tipo de slide / recurso | Fondo |
|---|---|---|---|---|
| 1 | portada | hace querer animar sin After | propia: ANIMADO letra a letra + cabezal que recorre una regla de tiempo | chocolate |
| 2 | promesa | VIDEO tachado: "es una página que se mueve sola" + mapa de 5 pasos | propia | crema |
| 3 | paso 1 | Las reglas: CLAUDE.md = tu proyecto base de After | regla (✗/✓) · gesto brillo | chocolate |
| 4 | paso 2 | El guion: el storyboard por tiempos = marcar el timeline | regla · gesto halo | crema |
| 5 | paso 3 | El código: seek(t) = tu playhead | regla · gesto subrayado | chocolate |
| 6 | paso 4 | El render: un PNG por frame = la cola de render | regla · gesto foco | crema |
| 7 | paso 5 | La revisión: notas del 1 al 10 | regla · gesto brillo | chocolate |
| 8 | giro | no necesitás programar: necesitás dirigir | giro | dorado |
| 9 | llamada | comentá CARRUSEL + 4 entregables en tarjetas con icono | cta | chocolate + foto |

Prueba de orden: sin reglas no hay guion que respetar, sin guion no se sabe qué codear, sin código no hay render, sin render no hay qué revisar. No se pueden cambiar de lugar.

## 3. Copy (slide a slide)
1. GUÍA · CLAUDE CODE — "Tu primer carrusel" / **ANIMADO** / "con Claude Code, sin abrir After" · `5 PASOS · 1 CARPETA · 0 KEYFRAMES`
2. "Si venís de After, pensás que esto es un" / **VIDEO** (se tacha) / "y es una página que se mueve sola" · "Claude Code no abre After Effects. Escribe una página que se mueve y le saca 30 fotos por segundo." · 1 Las reglas · 2 El guion · 3 El código · 4 El render · 5 La revisión · "El render va al final, no al principio."
3. PASO 1 · **REGLAS** — "tu proyecto base, en un CLAUDE.md" · "Como el proyecto de After que duplicás siempre. Lo escribís una vez y Claude lo lee en cada pedido." · ✗ / ✓ · "Cada regla borra un error del primer intento."
4. PASO 2 · **GUION** — "el storyboard, tiempo por tiempo" · "Como marcar el timeline antes de animar: el segundo, lo que se mueve y el sonido. En texto." · "Corregir una línea tarda segundos. Un render, minutos."
5. PASO 3 · **CÓDIGO** — "una función del tiempo" · "Cada slide es un HTML con window.seek(t). Es tu playhead: le das un segundo y dibuja ese frame." · "Mismo t, mismo frame. Por eso el loop cierra."
6. PASO 4 · **RENDER** — "Playwright saca fotos, ffmpeg las une" · "Tu cola de render, sin abrir nada: un PNG por frame, 30 fps, H.264 y su propio sonido." · "Un MP4 por slide. Nunca uno solo."
7. PASO 5 · **REVISIÓN** — "notas del 1 al 10, hasta llegar a 8" · "Hoja de contactos, prueba de loop y una nota por criterio. Corregís los 3 peores y repetís." · "Lo que no se revisa, se publica con errores."
8. REGLAS · GUION · CÓDIGO · RENDER · REVISIÓN — "No necesitás saber" / "programar." / "Necesitás saber" / **DIRIGIR.** · "Los cinco pasos ya los hacés en After." / "Ahora los escribís en vez de arrastrarlos."
9. Somos Uribe Bakes — "comentá" **CARRUSEL** "y te mando todo esto:" · CLAUDE.md (las reglas, listas para pegar) · Los 7 prompts (del pedido al render) · Plantilla seek(t) (un slide que se anima solo) · La guía completa (paso a paso, con ejemplos) · "TENÉS QUE SEGUIRNOS PARA RECIBIRLO"

## 4. Leyenda (va en leyenda.txt)
Ver `leyenda.txt`.

## 5. Notas (la rúbrica de referencias/critica.md, por ronda)
| Ronda | Ritmo | Movimiento | Jerarquía | Creatividad | Portada | Lectura en móvil | Loop | Sonido |
|---|---|---|---|---|---|---|---|---|
| 1 (estático) | 8 | — | 9 | 7 | 7 | 8 | — | — |
| 2 (estático + animado) | 8 | 8 | 9 | 8 | 8 | 8 | 9 (los 9 cierran; el 2 se corrigió pintando el tachado en canvas) | 8 (-14,1 LUFS, sin salto en la costura) |

Correcciones de la ronda 1 a la 2: bokeh amarillo demasiado saturado → dorado suave; la cookie desenfocada delante parecía una cara → más desenfoque y menos opacidad; definición y cuerpo pegados en los pasos → 12 px más de aire; foto del CTA gris → corrección de color cálida.
