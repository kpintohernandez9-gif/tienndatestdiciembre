# KHC Online — Tienda de ropa deportiva

Tienda online 100% deportiva para mujer y hombre: sets de entrenamiento, chándales y
conjuntos, leggins bota ancha y bota recta, shorts, tops, sudaderas, chaquetas y
accesorios. Todo en tejidos unicolor con una paleta de colores pastel y tonos tierra
(marrón, beige, rosa pálido, amarillo pastel, verde oscuro, arena, lila, burdeos).

## Cómo arrancar

```bash
npm start          # sirve la web en http://localhost:3000
```

No necesita build: es HTML + CSS + JavaScript moderno, con las fuentes y las
imágenes servidas desde la propia web.

## Despliegue (Vercel)

El proyecto es 100% estático: no requiere build ni servidor. Al importarlo en
Vercel, usa el preset **Other** (sin framework), con el **Build Command vacío** y
el **Output Directory `.`** (raíz). `vercel.json` fija `cleanUrls` y
`trailingSlash`.

Si el despliegue se ve sin estilos ni imágenes, casi siempre es que la
compilación no publicó las carpetas `css/`, `js/` y `assets/`. Solución:
1. En Vercel → Project → Settings → Build & Output, deja **Build Command** vacío
   y **Output Directory** en `.` (raíz).
2. Vuelve a desplegar el commit (`Deploy` → redeploy) o haz push a `main`.
3. Comprueba que `https://<tu-proyecto>.vercel.app/css/styles.css` devuelve
   `text/css` (no 404).

## Estructura

```
index.html          Portada (hero, categorías, sets de viaje, bestsellers, accesorios)
catalogo.html       Catálogo con filtros por género, categoría, color, talla y precio
producto.html       Ficha de producto (galería, tallas, detalle, relacionados)
carrito.html        Bolsa de compra con cupones y resumen
checkout.html       Datos de envío y pago (simulado)
confirmacion.html   Confirmación de pedido
css/styles.css      Sistema de diseño completo
js/data.js          Catálogo de productos (59 referencias) y utilidades
js/main.js          Cabecera, pie, carrito, buscador, favoritos y animaciones
js/home.js          Portada
js/catalogo.js      Lógica de filtros del catálogo
js/producto.js      Ficha de producto
js/carrito.js       Bolsa de compra
js/checkout.js      Checkout
js/confirmacion.js  Confirmación
server.js           Servidor estático sin dependencias
assets/img          Imágenes optimizadas de producto y banners
assets/fonts        Fuentes Cormorant Garamond y Jost (WOFF2)
tools/preparar-assets.py  Script que regenera e optimiza las imágenes
```

## Funcionalidades

- Carrito persistente (localStorage) con drawer lateral, cantidades y cupones
  (`KHC10`, `KHC15`, `ENVIOGRATIS`). Envío gratis a partir de 60 €.
- Favoritos, buscador con resultados en vivo y menú móvil.
- Catálogo filtrable y ordenable, con la selección reflejada en la URL.
- Fichas de producto con galería, guía de tallas y relacionados.
- Checkout con validación y confirmación de pedido.
- Diseño responsive con animaciones de aparición.

## Notas

- El pago es una demo: no se realiza ningún cargo ni se envían datos a nadie.
- Las imágenes son de demostración; sustitúyelas por las fotografías reales de
  tu catálogo cuando las tengas.
