# Versori Stock — Landing

Sitio público y página de descargas de **Versori Stock**, construido con **Astro** y **Tailwind CSS v4** como sitio estático servido por nginx en el servidor de Versori.

## Desarrollo local

```bash
npm install
npm run dev
```

Abre en `http://localhost:4321`.

### Probar botones de descarga en local sin tocar R2

Con `DESCARGAS_ABIERTAS = true` en `src/config.ts`.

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

## Publicación

Vive en `https://www.versoristock.com`. Son archivos: la imagen (`Dockerfile`) los
compila y los sirve con nginx, sin Node corriendo.

- Cada `push` a `main` corre `.github/workflows/deploy.yml`: tests, imagen en GHCR
  y despliegue en el servidor, sin corte.
- El dominio, HTTPS y la redirección a `www` están en `versori-infra`
  (`stacks/edge/nginx/sites/stock.conf`). La caché y las cabeceras, en
  `nginx/nginx.conf` de este repo.
- Secrets del repo: `DEPLOY_SSH_KEY`, `DEPLOY_KNOWN_HOSTS` y `DEPLOY_HOST`.
- Volver atrás o publicar sin GitHub Actions: `docs/runbooks/deploy-y-rollback.md`
  de `versori-infra`.

Para probar la imagen en local:

```bash
docker build -t versori-stock-landing .
docker run --rm -p 8080:8080 versori-stock-landing
```

## Descargas (R2)

Están apagadas: con `DESCARGAS_ABIERTAS = false` en `src/config.ts` los botones
dicen "Próximamente" y no hay nada para bajar. Para abrirlas, pasarlo a `true` y
revisar el permiso de abajo.

Los instaladores están en el bucket `versori-stock-releases`. Su CORS policy
(Settings) tiene que permitir la dirección de la landing; si falta, los botones
dicen "Próximamente":

```json
[
  {
    "AllowedOrigins": [
      "https://www.versoristock.com",
      "https://versori-stock.pages.dev",
      "http://localhost:4321"
    ],
    "AllowedMethods": ["GET", "HEAD"],
    "AllowedHeaders": ["*"],
    "MaxAgeSeconds": 3600
  }
]
```
