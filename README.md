# Versori Stock — Landing

Sitio público y página de descargas de **Versori Stock**, construido con **Astro** y **Tailwind CSS v4** como sitio estático para **Cloudflare Pages**.

## Desarrollo local

```bash
npm install
npm run dev
```

Abre en `http://localhost:4321`.

### Probar botones de descarga en local sin tocar R2

Mientras el bucket R2 no tenga una versión publicada (o para probar versiones sin pegarle a producción), creá un `.env` local copiando `.env.example` y activando:

```env
PUBLIC_DESCARGAS_MANIFEST=/descargas.dev.json
```

Sin esa variable, la página consulta `${URL_DESCARGAS}descargas.json` y muestra `"Próximamente"` si el archivo todavía no existe o falta alguna plataforma.

## Cómo está armada

- `src/pages/index.astro` ordena las secciones de `src/components/sections/`.
- `src/data/` tiene lo que más cambia: lugares del plano, planes, dudas y zonas del menú.
- **Precios:** se cargan en `src/data/planes.ts`. Con `precioMensual: null` la página muestra "A consultar".
- `src/assets/capturas/` son pantallas reales de la app con datos inventados y los colores de Versori. `src/components/dibujos/` son pantallas dibujadas: la web del dueño, los celulares y el ticket.
- `src/lib/marca.ts` guarda los trazos del logo. El de VERSORI no se redibuja.
- Colores: solo los de Versori (`src/styles/global.css`), sin amarillo ni verde.

Hace falta Node 24 (`nvm use`).

## Build de producción

```bash
npm run build
npm run preview
```

La salida estática queda en `dist/`.

## Configuración para Cloudflare Pages y R2

- **Cloudflare Pages (vía GitHub Actions, `.github/workflows/deploy.yml`):**
  - Nombre del proyecto en Pages: `versori-stock` (`https://versori-stock.pages.dev`)
  - Secrets del repo en GitHub (`Settings → Secrets and variables → Actions`):
    - `CLOUDFLARE_API_TOKEN` (permiso `Account · Cloudflare Pages · Edit`)
    - `CLOUDFLARE_ACCOUNT_ID`
  - Cada `push` a `main` corre `npm test`, `npm run build` (Node 24 vía `.nvmrc`) y publica `dist/`.
- **CORS del bucket R2 (`versori-stock-releases` → Settings → CORS policy):**
  Permitir `GET` desde `https://versori-stock.pages.dev` (y `http://localhost:4321` para pruebas locales):

  ```json
  [
    {
      "AllowedOrigins": [
        "https://versori-stock.pages.dev",
        "http://localhost:4321"
      ],
      "AllowedMethods": ["GET", "HEAD"],
      "AllowedHeaders": ["*"],
      "MaxAgeSeconds": 3600
    }
  ]
  ```

- **Al conectar dominio propio:**
  1. En Cloudflare Pages → Custom domains, agregar el dominio.
  2. En `src/config.ts`, cambiar `URL_DESCARGAS` a `https://descargas.<dominio>/` y `SITIO.url` (también `site` en `astro.config.mjs`).
  3. Actualizar `homepage` del `.deb` en `apps/desktop/package.json` del monorepo `versori-stock`.
