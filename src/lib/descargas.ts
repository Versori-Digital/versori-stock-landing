export interface DescargaWindows {
  version: string;
  exe: string;
}

export interface DescargaLinux {
  version: string;
  appimage?: string;
  deb?: string;
}

export interface ManifiestoDescargas {
  windows?: DescargaWindows;
  linux?: DescargaLinux;
}

export type PlataformaDetectada = 'windows' | 'linux' | 'otra';

export interface EnlacesResueltos {
  windows: {
    disponible: boolean;
    version?: string;
    exeUrl?: string;
  };
  linux: {
    disponible: boolean;
    version?: string;
    appimageUrl?: string;
    debUrl?: string;
    debNombre?: string;
  };
}

/**
 * Detecta la plataforma de escritorio desde el userAgent.
 * Dispositivos móviles (Android/iOS) caen en `otra` para no ofrecer un
 * instalador de Linux a un teléfono Android.
 */
export function detectarPlataforma(userAgent: string): PlataformaDetectada {
  const ua = userAgent.toLowerCase();
  if (/android|iphone|ipad|ipod|mobile/.test(ua)) {
    return 'otra';
  }
  if (/windows|win32|win64|wow64/.test(ua)) {
    return 'windows';
  }
  if (/linux|x11/.test(ua)) {
    return 'linux';
  }
  return 'otra';
}

export function normalizarBase(base: string): string {
  return base.endsWith('/') ? base : `${base}/`;
}

export function construirUrlDescarga(base: string, rutaRelativa: string): string {
  const limpia = rutaRelativa.replace(/^\/+/, '');
  return new URL(limpia, normalizarBase(base)).toString();
}

export function extraerNombreArchivo(ruta: string): string {
  const segmentos = ruta.split('/').filter(Boolean);
  return segmentos[segmentos.length - 1] ?? ruta;
}

function esObjeto(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}

function esTextoNoVacio(v: unknown): v is string {
  return typeof v === 'string' && v.trim().length > 0;
}

/**
 * Valida defensivamente el JSON del bucket y resuelve URLs absolutas contra `base`.
 * Nunca devuelve enlaces rotos si falta una plataforma o un campo.
 */
export function resolverManifiesto(
  crudo: unknown,
  base: string,
): EnlacesResueltos {
  const vacio: EnlacesResueltos = {
    windows: { disponible: false },
    linux: { disponible: false },
  };

  if (!esObjeto(crudo)) return vacio;

  const win = crudo.windows;
  if (esObjeto(win) && esTextoNoVacio(win.version) && esTextoNoVacio(win.exe)) {
    vacio.windows = {
      disponible: true,
      version: win.version.trim(),
      exeUrl: construirUrlDescarga(base, win.exe.trim()),
    };
  }

  const lin = crudo.linux;
  if (esObjeto(lin) && esTextoNoVacio(lin.version)) {
    const appimageUrl = esTextoNoVacio(lin.appimage)
      ? construirUrlDescarga(base, lin.appimage.trim())
      : undefined;
    const debRuta = esTextoNoVacio(lin.deb) ? lin.deb.trim() : undefined;
    const debUrl = debRuta ? construirUrlDescarga(base, debRuta) : undefined;
    const debNombre = debRuta ? extraerNombreArchivo(debRuta) : undefined;

    if (appimageUrl || debUrl) {
      vacio.linux = {
        disponible: true,
        version: lin.version.trim(),
        appimageUrl,
        debUrl,
        debNombre,
      };
    }
  }

  return vacio;
}
