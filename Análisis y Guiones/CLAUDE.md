# Análisis y Guiones · instrucciones para Claude

Espacio para **analizar videos** (propios de @uribebakes o de referencia) y **escribir guiones** de reels.
Hablar en español rioplatense, claro y sin jerga. El usuario no escribe comandos: los corre Claude.

## Carpetas
- `Videos/` — videos a analizar (nunca se modifican).
- `Análisis/<nombre-del-video>/` — `datos.json` (medido), `analisis.md` (escrito por Claude), `trabajo/` (fotogramas, audio; ignorado por git).
- `Guiones/AAAA-MM-DD - <tema>.md` — un guion por archivo.
- `Plantillas/` — `plantilla-analisis.md` y `plantilla-guion.md`: usarlas siempre.

## Analizar un video
1. Correr `python "Análisis y Guiones/scripts/analizar_video.py" "<video>"` (agregar `--transcribir` si hay voz y está instalado Whisper; si no, usar los subtítulos del video o preguntar).
2. Mirar `trabajo/planos.jpg` y los fotogramas sueltos con Read para entender qué se ve en cada plano.
3. Completar `analisis.md` con la plantilla. Los números (cortes/min, plano promedio, LUFS) salen de `datos.json`, no a ojo.
4. Comparar siempre contra `Reels con Claude/Mi estilo/Reglas-de-estilo.md` y cerrar con "ideas para robar" adaptadas a la marca.

## Escribir un guion
- Antes de escribir, preguntar (AskUserQuestion, máx. 4 preguntas) solo lo que falte: objetivo, producto, formato, duración.
- Dar **3 opciones de gancho**, guion en tabla (imagen · voz · texto en pantalla) y la lista de tomas a grabar.
- Respetar la guía de estilo: Impact en mayúsculas + Kepler amarillo en minúscula para el hook, CTAs cortos ("Pedí ya tu cookie"), emojis con moderación, nada de competencia ni caras de clientes.
- Cuando el guion esté grabado, el paso siguiente es editarlo con la skill `editar-reels-claude` (carpeta `Reels con Claude/`).
