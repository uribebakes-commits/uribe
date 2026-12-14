# Reglas de estilo · Alto Morfi

Guía inicial (primer proyecto). Se ajusta con cada reel según lo que pidan.

## Marca y tono
- Marca: **Alto Morfi** — tres emprendedores de la familia (vos, Agus y Ari) probando comida en distintos lugares.
- Tono: divertido, informal, como si lo vieran en el grupo de la familia. Reacciones genuinas, chistes entre ustedes, nada de impostado. Emojis con moderación (🍔🔥😂), nunca saturado.
- Prohibido: caras de otros clientes sin permiso (difuminar o recortar). No criticar destructivamente al local (se puede decir que algo no gustó, pero sin maltratar).

## Lienzo y zona segura
- Formato de entrega: 1080×1920 (vertical 9:16), para Instagram Reels + TikTok + YouTube Shorts.
- Zona segura: nada importante en los 220 px superiores, 380 px inferiores ni 140 px del lado derecho (UI de las apps).
- Material de origen mayormente horizontal (1920×1080) y con rotación variable (algunas tomas giradas 90°/180° por cómo se sostuvo el celular) — corregir orientación en Pasada 0 (`prepare.py --rotate`) antes de recortar a 9:16, revisando cada toma por separado porque no todas tienen la misma rotación.

## Tipografía
- **Título / hook de apertura**: `Anton` (`Mi estilo/tipografias/Anton-Regular.ttf`, OFL). Blanco `#FFFFFF`. Mayúsculas.
- **Línea de acento**: `Bebas Neue` (`Mi estilo/tipografias/BebasNeue-Regular.ttf`, OFL). Color rojo de acento `#E8291C`. Minúscula o mayúscula según el caso (definir al usarla la primera vez).
- **Subtítulos palabra-por-palabra**: `Bebas Neue`, blanco `#FFFFFF`.
- **Efecto de texto: sombra, nunca contorno/stroke.** Sombra suave: offset (6px, 8px) a 1080×1920, blur gaussiano ~6px, opacidad ~65% (negro).

## Color
- Blanco `#FFFFFF` (texto principal).
- Rojo de acento `#E8291C` (línea secundaria, CTAs, veredicto final).
- Negro `#0A0A0A` (fondos de tarjetas/gráficos si hacen falta).
- Sin paleta de fondo fija: se respeta el color real del local/plato en cámara.

## Subtítulos
- Palabra por palabra (1-2 palabras), fuente Bebas Neue, centrados horizontalmente.
- Posición: centro-bajo, pero flexible — se sube si el plato/mesa ocupa esa zona, para no taparlo.
- Entradas suaves 0.3–0.45s, sin rebote en el texto. Ningún subtítulo dura menos de 0.4s.

## Estructura típica de un reel (reseña de un lugar)
1. Llegada/exterior o primer plano del lugar (gancho: "fuimos a probar...").
2. Reacciones de los tres en la mesa (lo más genuino, no sobre-editado).
3. Platos en detalle, sincronizados con lo que se dice de cada uno.
4. Cierre con veredicto rápido (vale la pena / no vale la pena / precio aprox.) — no hace falta ser formal, pero sí dejarlo claro para quien mire.

## Motion graphics
- Sutil. Priorizar los subtítulos y el texto plano con sombra sobre la imagen real, igual que en el resto de reels de la familia.
- Gráficos: nivel equilibrado (subtítulos + alguna tarjeta puntual si hace falta mostrar precio/dirección), salvo ajuste por video.

## Ritmo y cortes
- Apuntar a un ritmo dinámico (cortes frecuentes en los platos y reacciones), sin llegar a sentirse picado — definir el número exacto de cortes/minuto con las primeras referencias reales cuando haya más de un reel para medir.

## Método de exportación final (correr siempre, en todo proyecto, como último paso antes de entregar el `FINAL - <tema>.mp4`)
Mismo método que el resto de proyectos de la familia (ver `Reels con Claude/Mi estilo/Reglas-de-estilo.md` de Uribe Bakes para el detalle completo): SDR BT.709 + `-movflags +faststart` siempre al final, y CRF 16/medium en los archivos de trabajo intermedios para no perder nitidez generación tras generación.
