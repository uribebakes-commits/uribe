# Plantilla · MALAS RESEÑAS (Uribe Bakes)

Fuente: *Pucho's Report* Vol. 039 (Guille Collado, 21/12/2026), trend 8, págs. 23-24.

## Qué es el trend
Los negocios muestran sus **malas reseñas desde un punto de vista positivo**: la queja, leída de nuevo, termina hablando bien del lugar
("tuve que esperar porque estaba lleno", "son tan grandes que no pude terminarla"). El informe lo recomienda sobre todo para negocios de servicios
y gastronomía. Los ejemplos que cita (Didi's, Jacob's y una cuenta de plantillas) son carruseles: portada "BAD REVIEWS at …" y después una reseña por slide.

Por qué funciona: genera curiosidad (nadie espera que una marca muestre lo malo), da humor y cercanía, y deja ver lo bueno sin que parezca propaganda.

## Cómo está armada la plantilla
1. **Portada:** BAD REVIEWS en Impact amarillo · "en Uribe Bakes" · "(y por qué nos encantan)".
2. a 5. **Una reseña por slide:** tarjeta tipo Google (inicial, nombre, fecha, estrellas, texto) sobre la foto de la cookie, y abajo **NUESTRA RESPUESTA**.
6. **Cierre:** "¿Ya nos probaste? Dejanos tu reseña. Buena o mala, las leemos todas." + logo + @uribebakes.

Podés poner de 3 a 6 reseñas: el carrusel se arma solo con las que haya.

## Cómo usarla
1. Abrí `plantilla.html` y editá solo el bloque de arriba (`PORTADA`, `RESENAS`, `CIERRE`).
2. Las fotos van en `fotos/`. Para cada reseña, si se puede, usá la foto de la cookie de la que habla.
3. `node render.js` y después `python3 videos.py` (para las slides con `video:` de fondo) generan `resultados/slide-01.png`… y `resultados/hoja.png`.
   Lo que quede entre corchetes sale resaltado en amarillo: es un hueco sin completar.

## El formato de las reseñas (versión humor)
Empiezan como una queja fuerte ("La peor decisión de mi semana", "Una estafa", "No vuelvo nunca más") y en la segunda frase se dan vuelta: la "queja" es un elogio.
Las de este carrusel están inventadas, en ese tono, y firmadas con apodos ("Alguien que iba por una sola", "Viajero frecuente") y "Reseña sincera":
no se presentan como reseñas de Google ni de personas reales. Mantené eso si sumás otras: apodo, no nombre real, y sin logo de Google.
Las slides de reseña llevan solo la reseña (sin respuesta de Uribe). El campo `respuesta` queda en la plantilla por si algún día lo querés volver a usar, pero no se muestra.

## Leyenda sugerida
Estas son las peores reseñas que nos podrían dejar 🙈
Spoiler: nos encantan.
¿Y vos? Dejanos la tuya, buena o mala, las leemos todas 👇
📍 Versalles y Uribelarrea

## Fondos actuales
1 portada-pistacho · 2 video de las cajas (clip-produccion 0-3,3 s) · 3 foto Kinder/Ferrero · 4 video de la fila en el local (clip-fila) · 5 video de cajas y bandeja (clip-produccion 3,3-6,6 s) · 6 foto pistacho · 7 video de la batidora (clip-produccion 6,6-10,4 s). Las slides con video salen en MP4 sin sonido.
