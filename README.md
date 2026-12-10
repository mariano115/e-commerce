# Porthos – tienda de camisas

Sitio de demostración de una camisería: catálogo con búsqueda y filtros, carrito
persistente y páginas de contacto y login de muestra. No procesa pagos ni pedidos.

- **Stack:** React 17, React Router 5, CSS propio (sin framework de UI).
- **Sin backend:** el catálogo está en `src/data/products.js` y el carrito vive en
  `localStorage`. No hay base de datos ni servicios externos.
- **Marca:** el logo es el nombre en letra gótica (`src/Fonts/Old English.ttf`).

## Desarrollo

```bash
npm install --legacy-peer-deps
npm start            # http://localhost:3000
npm test             # tests del carrito y del catálogo
npm run build        # genera /build
```

`react-scripts` 4 usa webpack 4, que en Node 17 o superior necesita:

```bash
NODE_OPTIONS=--openssl-legacy-provider npm run build
```

(en PowerShell: `$env:NODE_OPTIONS="--openssl-legacy-provider"`).

## Estructura

```
src/
  components/   Navbar, Footer, Hero, ProductsGallery, Logo, etc.
  context/      carrito (reducer puro + provider con localStorage)
  data/         catálogo de productos (datos de demostración)
  styles/       editorial.css: tokens y estilos del sitio
  views/        páginas: home, productos, carrito, contacto, login
```

## Publicar en AWS Amplify

El repo incluye `amplify.yml`, así que Amplify ya sabe cómo construirlo.

1. En la consola de Amplify, elegí **Host web app** y conectá GitHub.
2. Seleccioná este repositorio y la rama `main`.
3. Revisá que detecte `amplify.yml` y creá la app.
4. En **Hosting → Rewrites and redirects** agregá esta regla para que las rutas
   de la app (`/productos`, `/carrito`, …) no den 404 al recargar:

   | Source address | Target address | Type |
   | --- | --- | --- |
   | `</^[^.]+$\|\.(?!(css\|gif\|ico\|jpg\|js\|png\|txt\|svg\|woff\|woff2\|ttf\|map\|json\|webp)$)([^.]+$)/>` | `/index.html` | 200 (Rewrite) |

5. Cada push a `main` se publica automáticamente.

Con el plan Basic de Amplify (gratis) no hace falta configurar variables de
entorno ni secretos.

## Notas

- Los precios y los talles son de demostración.
- Las fotos de producto están en `src/images/CatalogProduct`.
