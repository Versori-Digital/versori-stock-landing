import { URL_DESCARGAS, URL_MANIFIESTO_OVERRIDE } from '../config';
import {
  detectarPlataforma,
  normalizarBase,
  resolverManifiesto,
  type EnlacesResueltos,
  type PlataformaDetectada,
} from '../lib/descargas';

const CLAVE_TEMA = 'versori-landing.tema';

function aplicarTema(tema: 'claro' | 'oscuro', guardar: boolean): void {
  document.documentElement.dataset.tema = tema;
  if (guardar) {
    try {
      localStorage.setItem(CLAVE_TEMA, tema);
    } catch {
      // Sin storage disponible: igual se aplica en la sesión actual.
    }
  }
  const btn = document.getElementById('btn-tema');
  if (btn) {
    btn.setAttribute(
      'aria-label',
      tema === 'oscuro' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro',
    );
  }
}

function inicializarTema(): void {
  const actual =
    document.documentElement.dataset.tema === 'oscuro' ? 'oscuro' : 'claro';
  aplicarTema(actual, false);

  const btn = document.getElementById('btn-tema');
  btn?.addEventListener('click', () => {
    const siguiente =
      document.documentElement.dataset.tema === 'oscuro' ? 'claro' : 'oscuro';
    aplicarTema(siguiente, true);
  });

  // Si el usuario no eligió tema manual, acompañar los cambios del sistema.
  const mq = window.matchMedia('(prefers-color-scheme: dark)');
  mq.addEventListener('change', (ev) => {
    try {
      const guardado = localStorage.getItem(CLAVE_TEMA);
      if (guardado === 'claro' || guardado === 'oscuro') return;
    } catch {
      // Continuar con preferencia del sistema.
    }
    aplicarTema(ev.matches ? 'oscuro' : 'claro', false);
  });
}

function inicializarGaleria(): void {
  const tabs = Array.from(
    document.querySelectorAll<HTMLButtonElement>('[data-tab-captura]'),
  );
  const paneles = Array.from(
    document.querySelectorAll<HTMLElement>('[data-panel-captura]'),
  );
  if (tabs.length === 0) return;

  const activar = (id: string, moverFoco = false): void => {
    for (const tab of tabs) {
      const activo = tab.dataset.tabCaptura === id;
      tab.setAttribute('aria-selected', String(activo));
      tab.tabIndex = activo ? 0 : -1;
      tab.classList.toggle('bg-brand-electrico', activo);
      tab.classList.toggle('text-white', activo);
      tab.classList.toggle('text-ink-secondary', !activo);
      if (activo && moverFoco) tab.focus();
    }
    for (const panel of paneles) {
      panel.hidden = panel.dataset.panelCaptura !== id;
    }
  };

  for (const tab of tabs) {
    tab.addEventListener('click', () => {
      const id = tab.dataset.tabCaptura;
      if (id) activar(id);
    });
    tab.addEventListener('keydown', (ev) => {
      const idx = tabs.indexOf(tab);
      if (ev.key === 'ArrowRight') {
        ev.preventDefault();
        const sig = tabs[(idx + 1) % tabs.length];
        if (sig?.dataset.tabCaptura) activar(sig.dataset.tabCaptura, true);
      } else if (ev.key === 'ArrowLeft') {
        ev.preventDefault();
        const prev = tabs[(idx - 1 + tabs.length) % tabs.length];
        if (prev?.dataset.tabCaptura) activar(prev.dataset.tabCaptura, true);
      }
    });
  }
}

function inicializarCopiarDeb(): void {
  const btn = document.querySelector<HTMLButtonElement>('[data-copiar-deb]');
  const code = document.querySelector<HTMLElement>('[data-deb-comando]');
  if (!btn || !code) return;

  btn.addEventListener('click', async () => {
    const texto = code.textContent?.trim();
    if (!texto) return;
    try {
      await navigator.clipboard.writeText(texto);
      const original = btn.textContent;
      btn.textContent = 'Copiado';
      window.setTimeout(() => {
        btn.textContent = original ?? 'Copiar';
      }, 1800);
    } catch {
      // Sin permiso de portapapeles: el usuario puede seleccionar el bloque.
    }
  });
}

function configurarBoton(
  el: HTMLAnchorElement | null,
  texto: string,
  href?: string,
): void {
  if (!el) return;
  const span = el.querySelector<HTMLElement>('[data-label], [data-hero-label]');
  if (span) {
    span.textContent = texto;
  } else {
    el.textContent = texto;
  }

  if (href) {
    el.href = href;
    el.removeAttribute('aria-disabled');
    el.removeAttribute('tabindex');
  } else {
    el.removeAttribute('href');
    el.setAttribute('aria-disabled', 'true');
    el.setAttribute('tabindex', '-1');
  }
}

function destacarPlataforma(plataforma: PlataformaDetectada): void {
  if (plataforma === 'otra') return;
  const badge = document.querySelector<HTMLElement>(
    `[data-badge-sistema="${plataforma}"]`,
  );
  if (badge) badge.hidden = false;

  const tarjeta = document.querySelector<HTMLElement>(
    `[data-tarjeta-plataforma="${plataforma}"]`,
  );
  if (tarjeta) {
    tarjeta.classList.remove('border-border');
    tarjeta.classList.add('border-accent');
  }
}

function aplicarDescargas(
  enlaces: EnlacesResueltos,
  plataforma: PlataformaDetectada,
): void {
  const btnHero = document.querySelector<HTMLAnchorElement>('[data-descarga-hero]');
  const metaHero = document.querySelector<HTMLElement>('[data-hero-meta]');
  const btnWin = document.querySelector<HTMLAnchorElement>(
    '[data-descarga="windows-exe"]',
  );
  const btnAppImage = document.querySelector<HTMLAnchorElement>(
    '[data-descarga="linux-appimage"]',
  );
  const btnDeb = document.querySelector<HTMLAnchorElement>(
    '[data-descarga="linux-deb"]',
  );
  const badgeWinVer = document.querySelector<HTMLElement>(
    '[data-version="windows"]',
  );
  const badgeLinVer = document.querySelector<HTMLElement>(
    '[data-version="linux"]',
  );
  const debComando = document.querySelector<HTMLElement>('[data-deb-comando]');

  // Windows
  if (enlaces.windows.disponible && enlaces.windows.exeUrl) {
    configurarBoton(btnWin, 'Descargar para Windows (.exe)', enlaces.windows.exeUrl);
    if (badgeWinVer && enlaces.windows.version) {
      badgeWinVer.textContent = `v${enlaces.windows.version}`;
      badgeWinVer.hidden = false;
    }
  } else {
    configurarBoton(btnWin, 'Próximamente');
  }

  // Linux (AppImage y .deb)
  if (enlaces.linux.disponible && enlaces.linux.appimageUrl) {
    configurarBoton(btnAppImage, 'Descargar AppImage', enlaces.linux.appimageUrl);
  } else {
    configurarBoton(btnAppImage, 'Próximamente');
  }

  if (enlaces.linux.disponible && enlaces.linux.debUrl) {
    configurarBoton(btnDeb, 'Descargar paquete .deb', enlaces.linux.debUrl);
    if (debComando && enlaces.linux.debNombre) {
      debComando.textContent = `sudo apt install ./${enlaces.linux.debNombre}`;
    }
  } else {
    configurarBoton(btnDeb, 'Próximamente');
  }

  if (enlaces.linux.disponible && badgeLinVer && enlaces.linux.version) {
    badgeLinVer.textContent = `v${enlaces.linux.version}`;
    badgeLinVer.hidden = false;
  }

  // Botón principal del Hero según sistema detectado
  const hayAlguna = enlaces.windows.disponible || enlaces.linux.disponible;

  if (!hayAlguna) {
    configurarBoton(btnHero, 'Próximamente');
    if (metaHero) {
      metaHero.textContent =
        'Primera versión en preparación · Windows 10/11 y Linux (64 bits)';
    }
    return;
  }

  if (plataforma === 'windows') {
    if (enlaces.windows.disponible && enlaces.windows.exeUrl) {
      configurarBoton(
        btnHero,
        `Descargar para Windows (v${enlaces.windows.version})`,
        enlaces.windows.exeUrl,
      );
      if (metaHero) {
        metaHero.textContent = `Windows 10/11 (64 bits) · v${enlaces.windows.version} · Se actualiza sola`;
      }
    } else {
      configurarBoton(btnHero, 'Próximamente');
    }
    return;
  }

  if (plataforma === 'linux') {
    if (enlaces.linux.disponible) {
      configurarBoton(
        btnHero,
        `Descargar para Linux beta (v${enlaces.linux.version})`,
        '#descargas-linux',
      );
      if (metaHero) {
        metaHero.textContent = `Linux 64 bits (beta) · AppImage y .deb · v${enlaces.linux.version}`;
      }
    } else {
      configurarBoton(btnHero, 'Próximamente');
    }
    return;
  }

  // Móvil, macOS u otro: ofrecer el salto a la sección de descargas
  const versionRef = enlaces.windows.version ?? enlaces.linux.version;
  configurarBoton(
    btnHero,
    versionRef ? `Descargar (v${versionRef})` : 'Descargar',
    '#descargas',
  );
  if (metaHero && versionRef) {
    metaHero.textContent = `Versión ${versionRef} · Windows 10/11 y Linux (64 bits)`;
  }
}

async function cargarDescargas(): Promise<void> {
  const plataforma = detectarPlataforma(navigator.userAgent);
  destacarPlataforma(plataforma);

  const manifiestoUrl =
    URL_MANIFIESTO_OVERRIDE.trim().length > 0
      ? URL_MANIFIESTO_OVERRIDE.trim()
      : `${normalizarBase(URL_DESCARGAS)}descargas.json`;

  try {
    const respuesta = await fetch(manifiestoUrl, {
      method: 'GET',
      cache: 'no-cache',
      headers: { Accept: 'application/json' },
    });
    if (!respuesta.ok) {
      throw new Error(`HTTP ${respuesta.status}`);
    }
    const datos: unknown = await respuesta.json();
    const enlaces = resolverManifiesto(datos, URL_DESCARGAS);
    aplicarDescargas(enlaces, plataforma);
  } catch {
    aplicarDescargas(
      {
        windows: { disponible: false },
        linux: { disponible: false },
      },
      plataforma,
    );
  }
}

inicializarTema();
inicializarGaleria();
inicializarCopiarDeb();
void cargarDescargas();
