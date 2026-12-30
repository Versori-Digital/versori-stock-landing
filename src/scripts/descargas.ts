import { DESCARGAS_ABIERTAS, URL_DESCARGAS, URL_MANIFIESTO_OVERRIDE } from '../config';
import {
  normalizarBase,
  resolverManifiesto,
  type EnlacesResueltos,
} from '../lib/descargas';

const URL_MANIFIESTO =
  URL_MANIFIESTO_OVERRIDE.trim() || `${normalizarBase(URL_DESCARGAS)}descargas.json`;

async function buscarUltimaVersion(): Promise<EnlacesResueltos> {
  try {
    const respuesta = await fetch(URL_MANIFIESTO, {
      cache: 'no-cache',
      headers: { Accept: 'application/json' },
    });
    if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
    return resolverManifiesto(await respuesta.json(), URL_DESCARGAS);
  } catch {
    return resolverManifiesto(null, URL_DESCARGAS);
  }
}

function enlazar(archivo: string, url: string | undefined): void {
  const boton = document.querySelector<HTMLAnchorElement>(
    `[data-descarga="${archivo}"]`,
  );
  if (!boton) return;
  if (!url) {
    boton.textContent = 'Próximamente';
    return;
  }
  boton.href = url;
  boton.removeAttribute('role');
  boton.removeAttribute('aria-disabled');
}

function escribirVersion(selector: string, version: string | undefined): void {
  if (!version) return;
  for (const lugar of document.querySelectorAll<HTMLElement>(selector)) {
    lugar.textContent = `Versión ${version}.`;
    lugar.classList.remove('invisible');
  }
}

/** Pone en los botones los instaladores de la última versión publicada. */
export async function iniciarDescargas(): Promise<void> {
  if (!DESCARGAS_ABIERTAS) return;
  const { windows, linux } = await buscarUltimaVersion();
  enlazar('exe', windows.exeUrl);
  enlazar('appimage', linux.appimageUrl);
  enlazar('deb', linux.debUrl);
  escribirVersion('[data-version-de="windows"]', windows.version);
  escribirVersion('[data-version-de="linux"]', linux.version);
  escribirVersion('[data-version]', windows.version ?? linux.version);
}
