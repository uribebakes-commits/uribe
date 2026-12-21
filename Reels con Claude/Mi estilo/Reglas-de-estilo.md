# Reglas de estilo · Uribe Bakes

Basada en el análisis de 7 Reels reales de @uribebakes (`Mi estilo/referencias/`), medidos con ffmpeg y muestreo de píxeles directo sobre los fotogramas.

## Catálogo de tomas (`Tomas/catalogo-clips.json`)
Todo clip que el usuario sube para un proyecto se guarda en `Tomas/` con su nombre original (sin el prefijo de subida) y se agrega una entrada a `Tomas/catalogo-clips.json`: `{"tags": [...], "desc": "..."}` con 3-6 palabras clave en español y una descripción corta de qué muestra (local/sucursal, producto, proceso, exterior/interior, si sale una cara, etc.), basada en inspección real de fotogramas — nunca en el nombre de archivo solo. Antes de armar el plan de B-roll de un nuevo reel, **leer este catálogo primero** y cruzarlo contra las menciones de la narración/guion (ej. "Uribelarrea", "relleno", "Versalles") para proponer qué clips ya guardados encajan, en vez de usar siempre los mismos o preguntarle al usuario qué tiene. Si un clip no se llegó a inspeccionar en detalle, anotarlo como `"sin revisar"` en vez de inventar una descripción.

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
- **Título / hook de apertura**: `Impact` (`Mi estilo/tipografias/Impact.ttf`). Blanco `#FFFFFF`. Mayúsculas. Tamaño **140px** @1080×1920.
  - Posición: **centrado horizontalmente**, arranca ~y=420 (1080×1920) — más abajo que el tercio superior, no pegado al borde de la zona segura de 220px.
- **Línea de acento / subtítulo de apoyo**: `Kepler Std Bold Semicondensed Italic Caption` (`Mi estilo/tipografias/KeplerStdBoldScnItCapt.otf`). Color amarillo `#FDDF0F`. Tamaño **128px**. Centrado horizontalmente, **apenas superpuesto** sobre la línea del título (arranca en ~y=540, solapando con el final del Impact). **Siempre en minúscula** (la línea en Impact va en mayúsculas, la de Kepler no).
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
- **Regla obligatoria, no opcional (el usuario ya tuvo que corregir esto varias veces): nunca asumir una sola posición Y fija para todo el video y entregarlo sin chequear.** Antes de renderizar los subtítulos definitivos de cualquier reel con cabeza parlante, extraer fotogramas de muestra (cada 1-2s, y obligatorio en cada cambio de plano/B-roll) del video base en la posición Y por defecto, mirarlos, e identificar TODOS los tramos donde la cara (o algo importante en cámara) quede debajo de esa altura — esto pasa seguido cuando la persona se acerca a cámara, se agacha, sostiene algo cerca de la cara, o cambia el encuadre entre tomas. Para cada tramo así, subir la Y de esos subtítulos específicos (por rango de tiempo) antes de armar el compuesto final, no después de que el usuario lo note. Si hay dudas sobre el encuadre de un tramo, pecar de cauto y revisar con más fotogramas en vez de asumir que el resto del video quedó bien porque una muestra parcial se vio bien.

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
- **Riser de apertura**: cuando el usuario pida "ponele el riser que suelo usar", usar el archivo propio en `Mi estilo/sonido/riser.mp3` (no generar uno con SynthFlow) — es su elección de sonido, no un efecto genérico. Va desde t=0, a ~20-25dB por debajo de la voz. **La música de fondo arranca recién cuando termina el riser** (con `adelay` por la duración del riser), nunca solapada desde el principio — el riser "despeja" antes de que entre la música.

## Marcas y logos
- Logo: `Mi estilo/logos/Uribe Bakes - logo.webp` (fondo blanco sólido) y `Uribe Bakes - logo (fondo transparente).png` (para superponer sobre video/tarjetas).
- Colores de marca del logo: dorado `#C7A165` ("Uribe"), negro `#414141` (script "Bakes").
- Usuario de Instagram/TikTok: `@uribebakes`.

## Prohibido
- Caras de clientes sin permiso explícito (difuminar o cortar).
- Mencionar o comparar con la competencia.
- Contornos/stroke en el texto (usar solo sombra).
- **Regla obligatoria de chequeo (no opcional): antes de entregar cualquier reel, revisar cada clip de B-roll usado buscando caras de terceros** (clientes, gente de fondo, cola, mostrador) — nunca asumir que un clip "de producto" no tiene gente solo por su descripción en el catálogo. Usar detección de caras (`cv2.CascadeClassifier` con `haarcascade_frontalface_default.xml` — instalar `opencv-python-headless==4.10.0.84`, NO la versión 5.x que quitó `CascadeClassifier`) sobre varios fotogramas de cada clip, confirmar visualmente los positivos (el detector da falsos positivos sobre texturas de comida), y difuminar con blur gaussiano doble solo las caras ajenas — nunca la cara del dueño/narrador.

## Método de exportación final (correr siempre, en todo proyecto, como último paso antes de entregar el `FINAL - <tema>.mp4`)
Después de tener el video terminado (con música y máster), aplicar SIEMPRE este remux de cierre — no es un parche puntual, es el paso final estándar de exportación:

```
ffmpeg -i video-terminado.mp4 -c copy -c:a copy \
  -color_primaries bt709 -color_trc bt709 -colorspace bt709 \
  -bsf:v "h264_metadata=colour_primaries=1:transfer_characteristics=1:matrix_coefficients=1" \
  -movflags +faststart \
  "FINAL - <tema>.mp4"
```

Por qué: los .mov del iPhone suelen traer metadata HDR (HLG, `color_transfer=arib-std-b67`, `color_primaries=bt2020`) aunque el contenido real que usamos es SDR de 8 bits (`yuv420p`). Esa metadata queda pegada en todos los renders intermedios si no se corrige, y aunque TikTok la tolera, **Instagram y YouTube pueden rechazar el archivo o no dejarlo cargar**. Este mismo comando también fuerza `+faststart` (ver más abajo por qué). Es un remux de metadata/contenedor — no reencodea los píxeles, es instantáneo. Verificar el resultado con `ffprobe -select_streams v:0 -show_entries stream=color_transfer,color_primaries` (debe decir `bt709` en los tres campos) antes de entregar.

## Checklist técnico de entrega (obligatorio en todo render final)
Lecciones de errores reales detectados en entregas — no repetir:
- **Silencio al inicio del video**: Whisper suele "estirar" el timestamp de la primera palabra hacia atrás (empieza a contar antes de que se oiga la voz real). Verificar con `ffmpeg -af silencedetect=noise=-35dB:d=0.05` sobre el clip final y recortar hasta dejar ~0.05s de aire antes del audio real, no hasta el timestamp crudo de Whisper.
- **Silencio entre secciones empalmadas** (ej. cuerpo → cierre con audio en off): el empalme de dos clips cortados por separado deja frecuentemente ~0.5-0.6s de silencio (cola del clip A + cabeza del clip B). Medir con silencedetect en la zona del corte y recortar ambos lados hasta que el hueco quede en el rango normal del resto del video (~0.1-0.2s), no simplemente pegar los clips tal cual salen de cada pasada.
- **Formatos de audio consistentes antes de concatenar**: si alguna sección se generó a partir de audio para Whisper (16kHz mono), el máster final de esa sección queda en 16kHz mono mientras el resto está en 48kHz estéreo. Concatenar pistas de audio con distinto sample rate/canales puede sonar en silencio o distorsionado en reproductores reales aunque ffprobe muestre datos. Verificar con `ffprobe -select_streams a -show_entries stream=sample_rate,channels` en cada tramo antes de concatenar, y re-samplear todo a un formato común (48kHz estéreo) si hace falta, antes de unir.
- **`-movflags +faststart` siempre en el archivo final** que se envía o exporta: si el átomo `moov` queda al final del archivo (default de ffmpeg), la reproducción en streaming puede cortarse antes de cargar todo el archivo (se ve/escucha incompleto aunque el archivo esté completo en disco). Verificar buscando si `moov` aparece antes que `mdat` en los primeros bytes del archivo.
- Al concatenar clips de distintas pasadas, usar `filter_complex concat` (que decodifica y re-codifica) en vez de el demuxer `concat -c copy`, salvo que se haya verificado que todos los parámetros de audio/video coinciden exactamente — el `-c copy` con streams distintos genera "Non-monotonic DTS" y puede corromper el audio.
- **Nivel de volumen (loudness) consistente entre secciones**: si una sección usa un audio grabado por separado (ej. un audio en off), medir su integrated LUFS (`ffmpeg -af loudnorm=print_format=summary -f null -`) contra el de la toma principal y normalizar con `loudnorm=I=<mismo LUFS que la toma principal>` antes de mezclarlo — si no, esa sección se escucha perceptiblemente más baja aunque el archivo "tenga audio".
- **No confiar en los timestamps de palabra de Whisper para detectar pausas**: a veces estira el límite de una palabra para cubrir un silencio real de hasta 1s+ (ej. "que" durando 1.2s), y a veces lo RECORTA cuando en realidad la persona tardó más en decir esa palabra (ej. "Chat," con una duración real mayor a la que Whisper le asignó). Usar la heurística de "duración esperada según cantidad de caracteres" para generar `keep.json` es poco fiable en ambas direcciones: puede dejar huecos de silencio falsos (que se sienten como un salto/corte brusco de cámara, "se traba") justo donde no hay pausa real. **Construir siempre `keep.json` a partir de `ffmpeg -af silencedetect=noise=-30dB:d=0.2` directamente sobre el audio** (no sobre el JSON de Whisper, no con una heurística de duración por palabra), tomando como segmentos a conservar el complemento de los silencios reales detectados, con pequeños cortes explícitos para retakes/muletillas específicas que el usuario señale. Recién después, transcribir el audio ya cortado para generar los subtítulos palabra por palabra.
- **El video/audio de una sección debe durar al menos tanto como el último subtítulo que muestra**: `captions.py` le da a la última frase una cola de display (hasta ~0.3-0.4s después de que termina de hablarse). Si el clip de video de esa sección se armó para durar exactamente lo mismo que el audio (sin margen), esa última palabra clave se corta a mitad de cartel. Antes de dar por cerrada una sección, comparar el `end` de la última entrada de `captions.json`/`captions.ass` contra la duración real del clip de video — si el cartel termina después, alargar la cola del video (freeze-frame del último fotograma) para cubrirlo con margen (~0.2-0.3s), en vez de confiar en que "audio y video miden lo mismo".
- **No usar la duración de un archivo re-decodificado (ffmpeg → PCM crudo) como fuente de verdad tras varias generaciones de reencodado AAC**: en este proyecto, decodificar el audio de un .mp4 que pasó por varios ciclos de encode/concat (cut.py segmento a segmento, concats sucesivos) dio sistemáticamente ~0.5-0.7s MÁS de los que el contenedor declara (`ffprobe -show_entries stream=duration` da un número, pero el PCM decodificado trae contenido real de más — no es silencio, es la voz real corriéndose más tarde de lo que la metadata dice). **No truncar nunca** un array/PCM decodificado a la duración "nominal" del contenedor — eso corta la cola real de la última frase (pasó 3 veces seguidas en este proyecto con "no te olvides de seguirnos", cortado antes de terminar). La forma correcta de armar la mezcla final:
  1. Nunca usar `-t <duración nominal>` para cortar el audio ya mezclado/filtrado — dejar que el audio mezclado corra a su largo natural (sin truncarlo con una cifra calculada).
  2. Para alinear con el video, usar `-shortest` al mezclar el audio final con el video (nunca con un `-t` fijo), y dejar que sea el stream de VIDEO (que no sufre este problema, su conteo de fotogramas con `ffprobe -count_frames` sí es confiable) el que determine el corte.
  3. Verificar siempre al final transcribiendo con Whisper los últimos ~6s del archivo entregado, confirmando que la última frase aparece completa — no alcanza con mirar que "las duraciones coincidan en ffprobe".
  4. Si la última toma del video es más corta que lo que la voz necesita (incluyendo el margen de este artefacto), alargar la cola con freeze-frame del último fotograma antes de mezclar música — mejor sobrar 1s de cola que cortar la frase.
- **Para eliminar pausas notables sin arriesgar cortar palabras reales (actualización al punto de silencedetect de arriba): ni `silencedetect` solo ni los timestamps de Whisper solos alcanzan.** `silencedetect` a veces marca como "silencio" el arranque suave de una palabra (ej. "no" empieza en voz baja y el detector lo clasifica como silencio hasta bien entrada la palabra, cortándole la cabeza), y Whisper a veces le asigna a una palabra corta (ej. "o", "por") una duración que en realidad incluye casi 1s de silencio posterior (el corte `[s,e]` de `cut.py` toma ese rango literal del archivo fuente, así que ese silencio "se cuela" como si fuera parte de la palabra conservada). La técnica que funcionó en este proyecto, combinando ambas fuentes:
  1. Generar `words-raw.json` (Whisper) y una lista de silencios reales con `ffmpeg -af silencedetect=noise=-30dB:d=0.15` sobre el mismo audio.
  2. Para cada palabra, calcular su "fin efectivo": si su duración es mucho mayor a lo esperable para su longitud (ej. `> max(0.35, nchar*0.11+0.15)` segundos), buscar un `silence_start` real que caiga dentro de su rango declarado y usar eso como el verdadero final de la palabra (el resto es silencio que Whisper le sumó).
  3. Construir los segmentos a conservar recorriendo las palabras en orden: mientras el hueco entre el fin-efectivo de una palabra y el inicio de la siguiente sea `< ~0.15s`, seguir en el mismo segmento (son pausas naturales del habla, no hace falta cortarlas); cuando el hueco sea `>= 0.15s`, cerrar el segmento ahí (con un pequeño margen, ~0.05s después de la palabra y ~0.04s antes de la siguiente) y empezar uno nuevo.
  4. Nunca anclar los cortes a los límites crudos de `silencedetect` sin cruzarlos contra las palabras — usar `silencedetect` solo para decidir DÓNDE hay pausas reales que ameritan cortar, y las palabras (con su fin-efectivo corregido) para decidir el borde EXACTO del corte, así nunca se recorta contenido real.
  5. Verificar siempre el resultado transcribiendo el `cut.mp4` final y comparando palabra por palabra contra el guion/transcripción limpia original — cualquier palabra faltante es señal de que el margen fue demasiado agresivo en ese punto.
- **Método fijo para "que no quede ningún silencio" sin perder palabras reales** (pedido explícito y repetido del usuario; validado en el proyecto "Galletas de Navidad" tras perder por accidente las palabras "tipo" y "cheesecake" tratando de cerrar huecos de forma demasiado agresiva). `cut.py` descarta por completo cualquier palabra cuyo rango `[start,end]` no quede 100% contenido dentro de un único segmento conservado — no la recorta, la hace desaparecer de `words.json` (el audio puede seguir ahí pero sin subtítulo ni forma de referenciarla). Esto significa que un corte que roza aunque sea 20-30ms el borde de una palabra real puede destruirla varias iteraciones después, aunque esa iteración puntual "se vea segura".
  1. Generar/mantener siempre `words-raw.json` (la transcripción Whisper completa, sin cortar) como referencia fija durante **todas** las iteraciones de recorte de un mismo proyecto — nunca validar los huecos nuevos solo contra el `words.json` ya cortado de la iteración anterior, porque ese archivo ya no contiene las palabras que una pasada previa descartó, así que un cierre de hueco posterior "parece" no tocar ninguna palabra cuando en realidad se está comiendo una palabra entera que ya había desaparecido de la vista pero seguía viva en el audio original.
  2. Antes de aceptar cualquier corte candidato `[a,b]` (venga de `silencedetect` o de cerrar el hueco entre dos palabras consecutivas), chequearlo contra **cada palabra de `words-raw.json` sin excepción** (no solo las vecinas inmediatas): si `[a,b]` se superpone con el rango `[start,end]` de cualquier palabra por más de ~5ms, rechazar el corte completo — no "recortarlo para que toque menos", directamente no cortar ahí. No usar tolerancias de margen que permitan tocar el borde de una palabra (ej. "si el corte toca el borde pero no el centro, está bien") — en la práctica alcanza con tocar el borde para que `cut.py` deje caer la palabra entera en una iteración posterior.
  3. Iterar en rondas cortas: (a) generar candidatos de `silencedetect`, (b) filtrar con el chequeo estricto de arriba contra `words-raw.json` completo, (c) escribir `keep.json`, (d) correr `cut.py`, (e) comparar el conteo de palabras y el texto de `words.json` contra la ronda anterior — si bajó el conteo o cambió una palabra que no se tocó a propósito, esa ronda fue destructiva: descartarla y repetir con un criterio más conservador, nunca seguir cerrando huecos sobre un estado ya roto.
  4. Con una toma ya grabada de forma fluida (pocas pausas reales de entrada), el piso realista suele ser unos pocos huecos de 0.1-0.3s pegados al borde de alguna palabra (una respiración real que Whisper incluyó dentro del rango de esa palabra) — eso ya no se puede cerrar sin perder contenido, y hay que aceptarlo en vez de seguir insistiendo.
- **Calidad de los archivos intermedios (evitar pérdida acumulada entre pasadas)**: un proyecto típico reencodea el vídeo varias veces en cadena (recorte, matte/texto detrás de cabeza, superposición de B-roll, superposición de gráficos/logos, subtítulos), y cada reencode vuelve a comprimir el resultado de la pasada anterior — con un CRF alto (ej. 18-19) la pérdida de nitidez se nota a simple vista al llegar al final de la cadena, aunque cada pasada individual "se vea bien". **Regla fija: todo archivo de trabajo intermedio (no el entregable final) se reencodea en CPU con `-preset medium -crf 16`** (ya configurado como valor por defecto de `kind="hq"` en `comun.py`, usado por `cut.py`/`prepare.py`/`make_base.py`; si se escribe un comando de ffmpeg a mano para una superposición o composición nueva, replicar este mismo CRF/preset en vez de usar valores más agresivos como crf 18-19 "porque total es solo un paso intermedio"). El entregable final nunca debe volver a comprimirse: el remux de cierre (SDR + faststart) y el mux de audio final van siempre con `-c:v copy`.

## Gancho de apertura (análisis de los 7 reels de referencia con más éxito, `Mi estilo/referencias/`)
Patrón idéntico en los 7, sin excepción, en los primeros 1-3s:
1. **Texto grande desde el primer fotograma.** Nunca arrancan "limpios" sin texto encima — el cartel de apertura (Impact blanco + línea de acento Kepler amarillo itálica) ya está en pantalla en el frame 0 o casi.
2. **El texto del gancho es siempre intriga, nunca una descripción neutra.** Ejemplos reales: "LA MAYOR DESILUSIÓN", "DEJÉ EL TRABAJO para emprender", "LO MÁS VENDIDO no son cookies", "ESTOY CANSADO de la Navidad". Apuestan a la confesión, el mito a desmentir, la queja identificable o el dato sorprendente — generan la pregunta "¿por qué?" antes de que la persona siga mirando. Incluso el más neutro de los 7 ("TE MOSTRAMOS nuestra producción") promete *ver algo*, no es una etiqueta.
3. **Debajo del gancho, proceso táctil en primer plano** (manos amasando, cortando, pesando) en 5 de 7 casos — no el producto terminado de entrada. Los otros 2 arrancan con la persona hablando directo a cámara, pero igual cortan a producto/proceso a los 2-3s.
4. **La frase del gancho se arma palabra por palabra en los primeros 2-4s** (ej. "Te mostramos cómo / porcionamos / y congelamos"), nunca aparece toda junta de un saque — mantiene el ojo leyendo y, por consiguiente, reteniendo.
**Regla para nuevos reels**: antes de escribir el guion/gancho de un reel nuevo, proponer un título de apertura que siga este patrón (confesión/mito/queja/dato, nunca una descripción plana) y mostrarlo al usuario para su OK antes de construir el resto.
