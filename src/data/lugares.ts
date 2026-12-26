import type { ImageMetadata } from 'astro';
import caja from '../assets/capturas/caja.webp';
import compras from '../assets/capturas/compras.webp';
import inventario from '../assets/capturas/inventario.webp';
import pos from '../assets/capturas/pos.webp';

export interface Lugar {
  id: string;
  nombre: string;
  /** Dónde va el cartel sobre el dibujo, en porcentaje. */
  posicion: { x: number; y: number };
  titulo: string;
  detalle: string;
  captura?: { src: ImageMetadata; alt: string };
}

export const LUGARES: readonly Lugar[] = [
  {
    id: 'mostrador',
    nombre: 'El mostrador',
    posicion: { x: 20.89, y: 24.28 },
    titulo: 'Cobrás sin soltar el teclado',
    detalle:
      'Escaneás, buscás por nombre o tocás la pantalla, y F12 cobra. Si aparece un código que todavía no cargaste, lo dejás anotado y seguís atendiendo.',
    captura: { src: pos, alt: 'Punto de venta con tres productos en el carrito' },
  },
  {
    id: 'segunda-caja',
    nombre: 'La segunda caja',
    posicion: { x: 38.72, y: 42.57 },
    titulo: 'Dos cajas, el mismo stock',
    detalle:
      'Se emparejan una sola vez y comparten productos, precios y clientes por la red del local. Cada una tiene su turno, su efectivo y su cierre.',
    captura: {
      src: caja,
      alt: 'Turno de una caja con el efectivo esperado y cada movimiento',
    },
  },
  {
    id: 'gondolas',
    nombre: 'Las góndolas',
    posicion: { x: 57.93, y: 32.8 },
    titulo: 'Sabés qué queda y por qué',
    detalle:
      'El stock sale de los movimientos: compras, ventas, ajustes y devoluciones. Si falta algo, ves cuándo salió y quién lo cargó. Lo que baja del mínimo te avisa.',
    captura: {
      src: inventario,
      alt: 'Inventario con el stock y el mínimo de cada producto',
    },
  },
  {
    id: 'deposito',
    nombre: 'El depósito',
    posicion: { x: 40.57, y: 5.27 },
    titulo: 'Llega el pedido y sube el stock',
    detalle:
      'Cargás la compra al proveedor y recibís todo o una parte. El stock sube solo con lo que llegó, y te queda anotado cuánto debés y cuándo vence.',
    captura: { src: compras, alt: 'Compras a proveedores, recibidas y pendientes' },
  },
  {
    id: 'sucursal',
    nombre: 'Otra sucursal',
    posicion: { x: 88.96, y: 49.5 },
    titulo: 'Otra dirección, el mismo negocio',
    detalle:
      'Cada sucursal vende por su cuenta y manda lo suyo a la nube. Ves el stock de todas juntas y pasás mercadería de una a otra.',
  },
  {
    id: 'computadora',
    nombre: 'Tu computadora',
    posicion: { x: 52.84, y: 69.75 },
    titulo: 'Mirás todo sin pisar el local',
    detalle:
      'Entrás desde la web, en la computadora o el celular. Ventas, stock, cajas y precios de todas las sucursales, en el momento.',
  },
];
