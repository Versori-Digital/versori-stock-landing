/** Desde este desplazamiento la barra puede esconderse. */
const ALTO_BARRA = 80;
/** Movimientos más chicos no cambian la barra: son temblores del dedo. */
const PASO_MINIMO = 4;
/** Una zona es la actual cuando su título pasó esta altura. */
const LINEA_DE_LECTURA = 200;

/**
 * Barra de arriba: se esconde al bajar y al saltar a una zona, para no tapar
 * el título, y vuelve apenas se sube un poco.
 */
export function iniciarMenu(): void {
  const barra = document.querySelector<HTMLElement>('[data-barra]');
  const boton = document.querySelector<HTMLButtonElement>('[data-abrir-menu]');
  const menu = document.getElementById('menu-celular');
  if (!barra || !boton || !menu) return;

  const enlaces = [...barra.querySelectorAll<HTMLAnchorElement>('[data-zona]')];
  const titulos = [...document.querySelectorAll<HTMLElement>('h2[id]')];
  let anterior = window.scrollY;
  let saltando = false;
  let finDelSalto = 0;

  const terminarSaltoEn = (ms: number): void => {
    window.clearTimeout(finDelSalto);
    finDelSalto = window.setTimeout(() => (saltando = false), ms);
  };

  const marcarZona = (): void => {
    const actual = titulos.findLast(
      (titulo) => titulo.getBoundingClientRect().top < LINEA_DE_LECTURA,
    );
    for (const enlace of enlaces) {
      if (enlace.dataset.zona === actual?.id) enlace.setAttribute('aria-current', 'true');
      else enlace.removeAttribute('aria-current');
    }
  };

  const actualizar = (): void => {
    const y = window.scrollY;
    const paso = y - anterior;
    let oculta = barra.hasAttribute('data-oculta');
    if (Math.abs(paso) > PASO_MINIMO) {
      oculta = paso > 0;
      anterior = y;
    }
    if (saltando) {
      oculta = true;
      terminarSaltoEn(200);
    }
    if (y < ALTO_BARRA || !menu.hidden) oculta = false;
    barra.toggleAttribute('data-oculta', oculta);
    barra.toggleAttribute('data-con-fondo', y > 8 || !menu.hidden);
    marcarZona();
  };

  const abrirMenu = (abierto: boolean): void => {
    menu.hidden = !abierto;
    boton.setAttribute('aria-expanded', String(abierto));
    actualizar();
  };

  boton.addEventListener('click', () => abrirMenu(menu.hidden));

  document.addEventListener('keydown', (evento) => {
    if (evento.key !== 'Escape' || menu.hidden) return;
    abrirMenu(false);
    boton.focus();
  });

  document.addEventListener('click', (evento) => {
    const enlace = (evento.target as Element).closest<HTMLAnchorElement>('a[href*="#"]');
    if (!enlace || enlace.pathname !== window.location.pathname) return;
    saltando = true;
    abrirMenu(false);
    terminarSaltoEn(500);
  });

  // Si la persona se mueve durante un salto, manda su gesto.
  for (const gesto of ['wheel', 'touchmove'] as const) {
    window.addEventListener(gesto, () => (saltando = false), { passive: true });
  }

  window.addEventListener('scroll', actualizar, { passive: true });
  actualizar();
}
