# Corrección: enlace de reseña de compra ("Programa no encontrado")

## Causa
Después de una compra, Hostinger manda un correo para calificar el producto. El enlace es:

    https://dojoevolve.com/product/claude-aplicado-12-flujos-de-trabajo-con-ia?rating=4&open-modal=EcommerceSubmitReviewModal&reviewerName=...&reviewerEmail=...&reviewToken=...

- La página `/product/:id` del sitio busca el producto en `https://api-ecommerce.hostinger.com/store/scha_01M487HRJSRD48S35MNHZRXVPE/products/{id}`.
  Esa API **solo acepta el ID** (`prod_...`). Con el slug responde 404, y el sitio muestra "Programa no encontrado". Verificado: por ID responde 200, por slug 404.
- El sitio no tiene el formulario de reseña (`open-modal=EcommerceSubmitReviewModal`), así que aunque encontrara el producto, el cuestionario no aparecería.

## Corrección (código de Horizons)

### 1. Aceptar slug en la página de producto
En el servicio de la tienda (la función que arma `${API}/store/${STORE}/products/${id}`, p. ej. `getProduct` en `src/api/EcommerceApi.js`), antes de pedir el producto convierte el slug en ID:

```js
async function resolveProductId(idOrSlug) {
  if (!idOrSlug || idOrSlug.startsWith('prod_')) return idOrSlug;
  let offset = 0;
  for (;;) {
    const r = await fetch(`${API_BASE}/store/${STORE_ID}/products?limit=100&offset=${offset}`);
    if (!r.ok) return idOrSlug;
    const j = await r.json();
    const list = j.products || [];
    const hit = list.find((p) => p.seo_settings?.slug === idOrSlug);
    if (hit) return hit.id;
    offset += list.length;
    if (!list.length || offset >= (j.count ?? 0)) return idOrSlug;
  }
}
// dentro de getProduct(id): const realId = await resolveProductId(id); ... usar realId en la URL
```

En la página de producto, cuando el parámetro de la ruta no empieza con `prod_` y el producto ya cargó, reemplaza la URL por la canónica **conservando el query string**:
`navigate(`/product/${product.id}${location.search}`, { replace: true })`.
Revisa también la comparación `product.id !== id` que decide si mostrar el spinner: con slug nunca coincide; compara contra el ID resuelto.

### 2. Formulario de reseña
- Crea `src/components/ProductReviewModal.jsx` con el contenido de `docs/horizons/ProductReviewModal.jsx`.
- En la página de producto, cuando ya cargó el producto: `<ProductReviewModal product={product} />`.
- Envía a `POST https://api-ecommerce.hostinger.com/v2/channels/scha_01M487HRJSRD48S35MNHZRXVPE/products/{id}/reviews`
  con `{ rating, email, reviewer_name, comment, verification_token }` (el `reviewToken` del correo marca la reseña como compra verificada).
  Respuestas: 201 creada · 409 ya existe · 403 reseñas desactivadas en la tienda. CORS para dojoevolve.com verificado.

### 3. Probar
1. `https://dojoevolve.com/product/claude-aplicado-12-flujos-de-trabajo-con-ia` debe abrir el curso.
2. El enlace del correo debe abrir el curso con el formulario y las estrellas ya marcadas.
