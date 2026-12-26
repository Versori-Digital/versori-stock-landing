/** Une los carteles del plano con las solapas que muestran cada lugar. */
export function iniciarLugares(): void {
  const seccion = document.querySelector<HTMLElement>('[data-lugares]');
  if (!seccion) return;

  const solapas = [...seccion.querySelectorAll<HTMLButtonElement>('[data-lugar]')];
  const paneles = [...seccion.querySelectorAll<HTMLElement>('[role="tabpanel"]')];
  const carteles = [
    ...document.querySelectorAll<HTMLButtonElement>('[data-ir-a-lugar]'),
  ];

  const mostrar = (id: string): void => {
    for (const solapa of solapas) {
      const elegida = solapa.dataset.lugar === id;
      solapa.setAttribute('aria-selected', String(elegida));
      solapa.tabIndex = elegida ? 0 : -1;
    }
    for (const panel of paneles) panel.hidden = panel.id !== `lugar-${id}`;
    for (const cartel of carteles) {
      cartel.setAttribute('aria-pressed', String(cartel.dataset.irALugar === id));
    }
  };

  for (const cartel of carteles) {
    cartel.addEventListener('click', () => {
      mostrar(cartel.dataset.irALugar ?? '');
      // Si el detalle quedó fuera de la vista, tocar el plano parecería no hacer nada.
      const arriba = seccion.getBoundingClientRect().top;
      if (arriba > window.innerHeight * 0.55) seccion.scrollIntoView();
    });
  }

  for (const [i, solapa] of solapas.entries()) {
    solapa.addEventListener('click', () => mostrar(solapa.dataset.lugar ?? ''));
    solapa.addEventListener('keydown', (evento) => {
      const paso = { ArrowRight: 1, ArrowLeft: -1 }[evento.key];
      if (!paso) return;
      evento.preventDefault();
      const siguiente = solapas[(i + paso + solapas.length) % solapas.length];
      mostrar(siguiente?.dataset.lugar ?? '');
      siguiente?.focus();
    });
  }
}
