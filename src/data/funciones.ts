export interface Funcion {
  titulo: string;
  descripcion: string;
  etiqueta: string;
}

export const FUNCIONES: readonly Funcion[] = [
  {
    titulo: 'Punto de venta',
    descripcion:
      'Cobrá en segundos con lector de códigos, descuentos, medios de pago combinados y vuelto calculado al instante.',
    etiqueta: 'Mostrador',
  },
  {
    titulo: 'Stock derivado de movimientos',
    descripcion:
      'El saldo no se edita a mano: cada venta, compra, ajuste o recuento queda asentado en el libro de movimientos.',
    etiqueta: 'Inventario',
  },
  {
    titulo: 'Caja y turnos',
    descripcion:
      'Apertura y cierre por turno, registro de retiros y egresos, y arqueo con detalle por medio de pago.',
    etiqueta: 'Caja',
  },
  {
    titulo: 'Clientes y cuenta corriente',
    descripcion:
      'Fiado ordenado con saldo actualizado, límite de crédito, pagos parciales y comprobantes por cliente.',
    etiqueta: 'Clientes',
  },
  {
    titulo: 'Proveedores y compras',
    descripcion:
      'Cargá pedidos, recibí mercadería total o parcial, actualizá costos y llevá el saldo pendiente con cada proveedor.',
    etiqueta: 'Compras',
  },
  {
    titulo: 'Reportes del negocio',
    descripcion:
      'Ventas por período, margen, productos más vendidos, artículos bajo mínimo y actividad diaria sin planillas aparte.',
    etiqueta: 'Gestión',
  },
  {
    titulo: 'Facturación electrónica ARCA',
    descripcion:
      'Emití comprobantes A, B o C directo desde la pantalla de cobro y reimprimí tickets cuando haga falta.',
    etiqueta: 'Fiscal',
  },
  {
    titulo: 'Cobro con Mercado Pago QR',
    descripcion:
      'Generá el QR por el monto exacto de la venta y confirmá el cobro en caja sin tipear importes en el posnet.',
    etiqueta: 'Pagos',
  },
  {
    titulo: 'Varias cajas en red local',
    descripcion:
      'Emparejá más de una PC en la misma red del local para compartir catálogo, stock y movimientos sin depender de Internet.',
    etiqueta: 'Red LAN',
  },
  {
    titulo: 'Backups automáticos',
    descripcion:
      'Respaldos locales programados y copia en la nube para recuperar tu comercio si la PC se rompe o se cambia.',
    etiqueta: 'Resguardo',
  },
  {
    titulo: 'Usuarios y permisos por rol',
    descripcion:
      'Cada persona entra con su cuenta: definí quién puede anular ventas, tocar costos, cerrar caja o ver reportes.',
    etiqueta: 'Seguridad',
  },
  {
    titulo: 'Modo oscuro',
    descripcion:
      'Interfaz clara en Papel o tema oscuro en Tinta, pensada para jornadas largas frente al monitor sin cansar la vista.',
    etiqueta: 'Interfaz',
  },
];
