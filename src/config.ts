/**
 * Única fuente de verdad para URLs externas, descargas y contacto.
 *
 * Al conectar un dominio propio, cambiar `URL_DESCARGAS` a
 * `https://descargas.<dominio>/` y `SITIO.url` al nuevo dominio.
 */

export const URL_DESCARGAS =
  import.meta.env.PUBLIC_URL_DESCARGAS ??
  'https://pub-7a35ba0b491d4f4395a18ea9ec00a45b.r2.dev/';

/**
 * Override opcional sólo para desarrollo local (p. ej. `/descargas.dev.json`).
 * En producción queda vacío y siempre se lee `${URL_DESCARGAS}descargas.json`.
 */
export const URL_MANIFIESTO_OVERRIDE =
  import.meta.env.PUBLIC_DESCARGAS_MANIFEST ?? '';

export const SITIO = {
  nombre: 'Versori Stock',
  eslogan: 'Gestión comercial y punto de venta para comercios argentinos',
  descripcion:
    'Aplicación de escritorio para comercios argentinos. Vendé sin Internet, controlá stock y caja, facturá con ARCA y cobrá con Mercado Pago QR.',
  url: 'https://versori-stock.pages.dev',
  idioma: 'es-AR',
} as const;

export const CONTACTO = {
  email: 'versoridevelopment@gmail.com',
  emailHref: 'mailto:versoridevelopment@gmail.com',
  whatsappDisplay: '+54 9 3704 77-0647',
  whatsappHref: 'https://wa.me/5493704770647',
  instagramDisplay: '@versoridigital',
  instagramHref: 'https://www.instagram.com/versoridigital',
} as const;
