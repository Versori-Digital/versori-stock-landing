/** Negocio inventado con el que se dibuja la web del dueño. */
export const SUCURSALES = [
  { nombre: 'Centro', vendido: '$ 1.284.300', porcentaje: 92 },
  { nombre: 'Norte', vendido: '$ 862.150', porcentaje: 62 },
  { nombre: 'Terminal', vendido: '$ 641.900', porcentaje: 46 },
] as const;

export const VENDIDO_HOY = '$ 2.788.350';

/** Unidades de cada producto, en el mismo orden que `SUCURSALES`. */
export const STOCK_POR_SUCURSAL = [
  { producto: 'Yerba 1 kg', unidades: [34, 6, 21] },
  { producto: 'Aceite 900 ml', unidades: [79, 41, 0] },
  { producto: 'Fideos 500 g', unidades: [112, 58, 37] },
] as const;

/** Por debajo de esta cantidad, el número se marca. */
export const STOCK_BAJO = 10;
