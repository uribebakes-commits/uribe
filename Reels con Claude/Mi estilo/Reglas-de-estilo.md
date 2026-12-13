# Reglas de estilo · Uribe Bakes

Basada en el análisis de 7 Reels reales de @uribebakes (`Mi estilo/referencias/`), medidos con ffmpeg y muestreo de píxeles directo sobre los fotogramas.

## Marca y tono
- Marca: **Uribe Bakes** — "NY cookies", Versalles y Uribelarrea, Buenos Aires.
- Tono: español rioplatense, casual, directo. CTAs cortos ("Pedí ya tu cookie", "Reservá por acá"). Preguntas retóricas ocasionales. Emojis con moderación (🎄🎁💰), nunca saturado.
- Por reel, el tono puede ajustarse (ej. informativo/calmo para contenido de producto, más energético para lanzamientos) — se define en la entrevista previa a cada edición.
- **Prohibido**: caras de clientes sin permiso (difuminar o recortar). No mencionar ni comparar con la competencia.

## Lienzo y zona segura
- Formato de entrega: 1080×1920 (vertical 9:16), para Instagram Reels + TikTok + YouTube Shorts.
- Zona segura: nada importante en los 220 px superiores, 380 px inferiores ni 140 px del lado derecho (UI de las apps).
- Clips horizontales: recorte centrado a 9:16 (no rotación literal), salvo que la persona salga de costado en cámara.

## Tipografía
- **Título / hook de apertura**: `Impact` (`Mi estilo/tipografias/Impact.ttf`). Blanco `#FFFFFF`. Mayúsculas. Tamaño grande (~108px @1080×1920), peso de la fuente ya es bold por diseño.
  - Posición: **centrado horizontalmente**, arranca ~y=460 (1080×1920) — más abajo que el tercio superior, no pegado al borde de la zona segura de 220px.
- **Línea de acento / subtítulo de apoyo**: `Kepler Std Bold Semicondensed Italic Caption` (`Mi estilo/tipografias/KeplerStdBoldScnItCapt.otf`). Color amarillo `#FDDF0F`. Tamaño ligeramente **mayor** que el título (~100px vs ~108px del Impact, se percibe más grande por el itálico). Centrado horizontalmente, **apenas superpuesto** sobre la línea del título (no debajo con espacio: arranca mientras el Impact todavía está terminando, solapando unos 20-30px).
- **Subtítulos palabra-por-palabra** (cuerpo del video): `Kepler Std Bold Semicondensed Italic Caption`, blanco `#FFFFFF`.
- **Efecto de texto: sombra, nunca contorno/stroke.** Sombra suave: offset (6px, 8px) a 1080×1920, blur gaussiano ~6px, opacidad ~65% (negro).

## Color
- Blanco `#FFFFFF` (texto principal).
- Amarillo de acento `#FDDF0F` (línea secundaria del hook, CTAs destacados).
- Sombra: negro `#000000` a ~65% de opacidad, difuminada (no sólida).
- Sin paleta de fondo fija: se respeta el color real del local/producto en cámara.

## Subtítulos
- Palabra por palabra (1-2 palabras), fuente Kepler Std Bold Scn It Caption, centrados horizontalmente.
- Posición: **centro-bajo, pero flexible** — se sube si el encuadre real (cartel, mostrador, producto) ocupa esa zona, para no taparlo. Nunca sobre la cara.
- Entradas suaves 0.3–0.45s, sin rebote en el texto. Ningún subtítulo dura menos de 0.4s.

## Motion graphics
- **Sutil, no sobre-producido** — tus referencias reales casi no usan tarjetas de cristal/rebote; priman los textos planos con sombra sobre la imagen real.
- Tarjetas de cristal (estilo-cristal.css / rebote.js de la skill) solo si hace falta mostrar un dato aislado (precio, logo) que no esté ya visible en cámara — uso mínimo.
- Gráficos para este proyecto: nivel **equilibrado** (subtítulos + 4-6 tarjetas con logo/cartel/menú), salvo ajuste por video.

## Ritmo y cortes
- Medido sobre 7 referencias: **16 a 41 cortes/minuto**, plano promedio entre 1.4s y 3.4s (un video institucional más estático llega a 9.3s/plano — es la excepción, no la norma).
- Para B-roll dinámico: apuntar a planos de ~1.5–2s.
- Para toma principal (cabeza parlante): cortar silencios y tomas falsas (>0.4s de pausa), dejar ~0.1s de respiración entre cortes.

## Sonido
- Música: elegida por proyecto (Synthwave 80s / Lo-Fi / propia / sin música) en la entrevista previa.
- Efectos de sonido puntuales (whoosh en cambios de escena, golpe en ganchos) entre 20–25 dB por debajo de la voz.
- Música de fondo 12 dB por debajo de la voz, con ducking de 7 dB al hablar.
- Máster final: −14 LUFS integrados, pico real < −1 dB.

## Marcas y logos
- Logo: `Mi estilo/logos/Uribe Bakes - logo.webp` (fondo blanco sólido) y `Uribe Bakes - logo (fondo transparente).png` (para superponer sobre video/tarjetas).
- Colores de marca del logo: dorado `#C7A165` ("Uribe"), negro `#414141` (script "Bakes").
- Usuario de Instagram/TikTok: `@uribebakes`.

## Prohibido
- Caras de clientes sin permiso explícito (difuminar o cortar).
- Mencionar o comparar con la competencia.
- Contornos/stroke en el texto (usar solo sombra).
