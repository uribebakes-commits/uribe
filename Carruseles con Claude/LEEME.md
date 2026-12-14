# Carruseles con Claude · Uribe Bakes

Carruseles de Instagram (1080×1350, 4:5) con el mismo estilo que los Reels:
Impact blanco para el título, Kepler amarillo `#FDDF0F` de acento, sombra suave (nunca contorno).
Tipografías y logo se toman de `Reels con Claude/Mi estilo/`.

- `Fotos/` → dejá acá tus fotos para carruseles (las originales no se modifican).
- `Carruseles/<fecha> - <tema>/` → un proyecto por carrusel:
  - `fotos/` las fotos que usa, `carrusel.json` el texto de cada placa, `entregable/` los PNG listos para subir.
- `plantilla/render.js` → genera las placas:
  `node "Carruseles con Claude/plantilla/render.js" "Carruseles con Claude/Carruseles/<proyecto>"`

Campos por placa en `carrusel.json`: `foto`, `encuadre` (ej. "center 60%"), `posicion` (arriba/centro/abajo),
`titulo`, `acento`, `texto`, `tamTitulo`, `tamAcento`, `tamTexto`, `logo`, `logoAncho`, `usuario`, `fondo`.
La placa 1 lleva "deslizá →" y las demás el número (2/6…).
