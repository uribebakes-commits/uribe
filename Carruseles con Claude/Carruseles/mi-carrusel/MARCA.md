# MARCA.md · Viegas Estudio

> La marca para la skill **carrusel-animado**. Sacada de viegasestudio.com y de las presentaciones de Viegas Academy (clases del 17 y 24 de septiembre y del 1 de octubre de 2026). `nuevo.py` la copia en cada proyecto.

## Identidad
- **Cuenta:** `@viegasestudio` (Instagram, TikTok y YouTube)
- **Nombre en la cabecera:** `VIEGAS ESTUDIO` con el rayo dorado a la izquierda
- **Persona:** Diego Viegas · agencia de edición y motion graphics · Viegas Academy (+500 alumnos, +300 casos de éxito)
- **Qué hace la cuenta:** forma editores y edita para marcas. Premiere Pro, After Effects y criterio.
- **Frase de la marca:** "No te pagan por lo que sabes. Te pagan por lo que pueden ver."

## Tono
- [x] directo/creador · educativo para editores (muchos empiezan en CapCut o en el teléfono)
- Habla de tú, frases cortas, números reales (precios en $, porcentajes de las encuestas). Nunca insulta al que edita en CapCut: "no es el programa, es lo que haces con él".

## Tipografía (una alta, una quieta, una etiqueta)
- **Alta:** Anton 400, siempre en mayúsculas (palabras gigantes, números, nombres)
- **Quieta:** Rajdhani 700 para frases y subtítulos, 600 para el cuerpo
- **Etiqueta:** JetBrains Mono 500/700, mayúsculas con tracking, para rótulos, cifras y el pie
- **Archivos:** `fuentes/` (Anton, Rajdhani y JetBrains Mono, licencia OFL)

## Color (60-30-10)
| Papel | Hex | Uso |
|---|---|---|
| noche (fondo oscuro, 60 %) | `#0B0614` | portada, pasos impares, CTA. Con la rejilla de 60 px y una luz violeta contenida en la esquina |
| violeta (30 %) | `#7C3AED` | el slide de giro; acento sobre fondo claro |
| lavanda (fondo claro) | `#EFE9FA` | slide 2 y pasos pares, con la rejilla violeta al 7 % |
| oro (10 %, el único acento sobre oscuro) | `#F2C84B` | la palabra gigante, píldoras, barras, el rayo |
| texto claro / tinta | `#F1EEFB` / `#150A24` | texto sobre oscuro / sobre claro |
- Por slide: un color principal + un acento. Oro sobre noche y violeta; violeta sobre lavanda (el oro no tiene contraste sobre claro).
- Rojo `#FF5470` solo para alertas, nunca en el carrusel.

## Elenco y set
- **Elenco:** Diego (foto: `recursos/foto-diego.jpg`, en su estudio con luz violeta y los monitores de Viegas Estudio detrás)
- **Set recurrente:** el estudio de edición con luz violeta. **CTA:** la foto de Diego arriba, "Me llamo / DIEGO VIEGAS" en la esquina, "comenta PALABRA" debajo.

## Anatomía fija
- Cabecera: rayo + `VIEGAS ESTUDIO` + etiqueta del slide en mono (la esquina superior derecha queda libre para el contador)
- Pie: `@viegasestudio` a la izquierda · `edición · motion · ia` en x = 676
- Último slide: "Me llamo Diego Viegas", "comenta PALABRA", entregable de 3 partes con ✓, "TIENES QUE SEGUIRME PARA RECIBIRLO"

## Movimiento de la marca (de las presentaciones de Viegas Academy)
- Entradas: suben 36 px con desenfoque de 14-16 px → 0 y la curva `--out` (.16,1,.3,1); cascada de 0,09 s.
- Títulos letra a letra: suben 80-100 px girando 8° con desenfoque de 12-16 px y `--spring` (.34,1.56,.64,1).
- Palabras a 45 ms con desenfoque de 10 px; cuerpos línea a línea en blur fade (escala 1,12 → 1).
- Salidas hacia arriba con desenfoque de 7 px. Aterrizajes aplastados (1,18 × 0,82) con onda de impacto.
- Profundidad de campo: orbes que flotan, viñeta, grano, bokeh y recursos desenfocados delante y detrás.

## Prohibiciones de esta marca
- Nada de texto en degradé ni el brillo neón del logo: en el carrusel el rayo va plano, en oro.
- Nada de liquid glass ni partículas en los slides (eso vive en la web y en las presentaciones).
- No nombrar el programa con el que se hizo cada ejemplo de edición.
