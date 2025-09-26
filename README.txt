
# Sabiduría Animal · Tienda Afiliados (Estático)

Sitio **listo para publicar** en GitHub Pages o Netlify. Incluye:
- Buscador, filtros, ordenamiento
- 60 productos de ejemplo (edítalos en `data/products.json`)
- Enlaces "Ver en Amazon" con **tag** de afiliado (placeholder)
- Botón directo y **QR** al canal de YouTube: http://www.youtube.com/@SABIDURIAANIMAL86
- Diseño responsive, colores vivos, profesional

## Publicar en GitHub Pages
1. Crea un repositorio nuevo: `sabiduria-animal-shop`
2. Sube **todo** el contenido de esta carpeta (incluida la carpeta `data/`).
3. En **Settings → Pages** selecciona *Deploy from a branch* → Branch: `main` (o `master`) → `/root`.
4. Guarda y abre la URL que te da GitHub Pages.

> Si usas un branch distinto, verifica que `index.html` esté en la raíz del branch publicado.

## Publicar en Netlify (drop-in)
1. Entra a https://app.netlify.com/ y elige **Add new site** → **Import an existing project**.
2. Conecta con GitHub y selecciona el repo.  
   - Build command: *(vacío)*  
   - Publish directory: `/` (raíz)
3. Deploy.

## Cambiar el TAG de Afiliado
- Edita `data/products.json` y reemplaza `tu-tag-afiliado-20` por tu código real.
- Para links de un producto exacto, cambia `affiliate_url` a la URL del producto con tu `tag`.

## Personalizar
- Colores y estilos: `css/styles.css`
- Lógica: `js/app.js`
- Logo/Favicon: en `assets/`

¡Listo! 💥
