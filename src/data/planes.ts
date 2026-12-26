export interface Plan {
  nombre: string;
  detalle: string;
  /** Pesos por mes. `null` mientras no haya precio: se muestra "A consultar". */
  precioMensual: number | null;
}

export const PLANES: readonly Plan[] = [
  {
    nombre: 'Una caja',
    detalle: 'Para el local que recién ordena los números.',
    precioMensual: null,
  },
  {
    nombre: 'Varias cajas',
    detalle: 'Un local con dos o más puestos de cobro.',
    precioMensual: null,
  },
  {
    nombre: 'Varias sucursales',
    detalle: 'Todos tus locales y la web para manejarlos.',
    precioMensual: null,
  },
];
