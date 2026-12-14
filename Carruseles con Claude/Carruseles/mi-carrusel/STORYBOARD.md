# STORYBOARD · Tu primer carrusel animado con Claude Code

120 BPM: 1 tiempo = 0,5 s · 1 compás = 2 s. El frame 0 de cada slide es el PNG estático (reposo completo).
Portada y llamada 8 s; el resto 6 s. Total 58 s = 29 compases de la misma canción (Synthwave 80s, semilla #8492).
En todos: salida 0,12 → 0,32 s (el texto sube y se desenfoca) y reposo en los últimos 0,8 s.

## Slide 01 · portada · 8 s · compases 1–4 · gesto: brillo
| t | lo que se mueve | entrada / curva | sonido |
|---|---|---|---|
| 0,5 | "Tu primer carrusel", palabra a palabra | sube · blur 14 → 0 | barrido |
| 0,85 | ANIMADO, letra a letra; el cursor parpadea al final | sube 60 px · blur 22 → 0 | barrido (1,0) |
| 1,4 | "con Claude Code, sin abrir After" | sube · blur 12 | — |
| 1,9 | recibo 5 PASOS · 1 CARPETA · 0 KEYFRAMES | enfoque | — |
| 2,0 | brillo cruza ANIMADO + halo amarillo detrás | 1,2 s | brillo |
| 2,5 → 4,5 | el cabezal recorre la regla de tiempo, las marcas se encienden | inOut | barrido |
| 5,0 → 5,5 | rebobina | inOut | barrido suave |
| 5,5 / 6,0 / 6,5 | se ilumina cada parte del recibo | corte en el tiempo | clic ×3 |
| 7,2 → 8,0 | reposo | — | — |

## Slide 02 · promesa · 6 s · compases 5–7 · gesto: halo
| t | lo que se mueve | entrada | sonido |
|---|---|---|---|
| 0,5 | "Si venís de After, pensás que esto es un" | sube por palabra | barrido |
| 0,8 | VIDEO se enfoca letra a letra | enfoque · blur 26 | barrido (1,0) |
| 2,0 | la barra dorada tacha VIDEO | se dibuja 0,5 s | barrido |
| 2,2 | halo dorado detrás de VIDEO | 1,8 s | campana (2,5) |
| 2,6 / 2,9 | frase y cuerpo, línea a línea | sube / enfoque | — |
| 3,3 | las 5 pastillas del mapa | sube, 0,1 s entre una y otra | clic (3,5) |
| 4,1 | "El render va al final, no al principio." | sube | clic (4,5) |

## Slides 03–07 · los 5 pasos · 6 s cada uno · compases 8–22
Misma maqueta (S.regla): píldora PASO N (lado, 0,5) → palabra gigante (1,0) → gesto (1,6) → definición y cuerpo → terminal ✗ (se escribe el comando, sale la salida) → terminal ✓ un tiempo después → barra de cierre (lado, 4,5).
Cambia la entrada y el gesto, sin repetir seguido:
| Slide | Paso | Fondo | Entrada de la palabra | Gesto (1,6 s) | Sonido del gesto |
|---|---|---|---|---|---|
| 03 | REGLAS | chocolate | sube | brillo | brillo |
| 04 | GUION | crema | enfoque | halo | campana |
| 05 | CÓDIGO | chocolate | pista (letras desde afuera) | subrayado | barrido |
| 06 | RENDER | crema | sube | foco (rack focus) | barrido |
| 07 | REVISIÓN | chocolate | enfoque | brillo | brillo |
Al fondo, el número del paso en contorno (01 … 05) con parallax; delante, una cookie desenfocada abajo a la derecha.

## Slide 08 · giro · 6 s · compases 23–25 · gesto: foco + brillo
| t | lo que se mueve | entrada | sonido |
|---|---|---|---|
| 0,5 | REGLAS · GUION · CÓDIGO · RENDER · REVISIÓN | enfoque | barrido |
| 0,8 → 1,45 | "No necesitás saber / programar. / Necesitás saber" | sube por palabra | — |
| 1,4 | rack focus del fondo | 1,6 s | barrido (1,5) |
| 1,7 | DIRIGIR. se enfoca letra a letra | enfoque · blur 26 | — |
| 3,0 | brillo cruza DIRIGIR. | 1,2 s | brillo |
| 3,2 | las dos líneas de cuerpo | enfoque | — |
| 3,5 → 5,1 | se marca cada paso de la etiqueta | corte en el tiempo | clic |

## Slide 09 · llamada · 8 s · compases 26–29
| t | lo que se mueve | entrada | sonido |
|---|---|---|---|
| 0,3 → 7,4 | la foto de producto empuja y vuelve | campana | — |
| 0,5 | "Somos / URIBE BAKES" | sube | clic (selecciona) |
| 0,9 | "comentá" | enfoque | — |
| 0,5 → 1,0 | CARRUSEL seleccionado, se borra | — | barrido |
| 1,5 → 3,25 | se teclea CARRUSEL con cursor | 0,25 s por letra | tecla ×8 |
| ≈3,5 | brillo en CARRUSEL + halo | 1,2 s | brillo |
| ≈3,7 | "y te mando todo esto:" | sube | — |
| ≈4,0 → 5,5 | 4 tarjetas con icono (CLAUDE.md, 7 prompts, seek(t), guía) | ventana, 0,5 s entre una y otra | clic ×4 |
| ≈6,0 | TENÉS QUE SEGUIRNOS PARA RECIBIRLO | enfoque | — |
| 7,2 → 8,0 | reposo | — | — |
