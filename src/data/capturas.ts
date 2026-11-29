import type { ImageMetadata } from 'astro';
import posClaro from '../assets/capturas/pos-claro.png';
import posOscuro from '../assets/capturas/pos-oscuro.png';
import tableroClaro from '../assets/capturas/tablero-claro.png';
import tableroOscuro from '../assets/capturas/tablero-oscuro.png';
import productosClaro from '../assets/capturas/productos-claro.png';
import productosOscuro from '../assets/capturas/productos-oscuro.png';
import ventasClaro from '../assets/capturas/ventas-claro.png';
import ventasOscuro from '../assets/capturas/ventas-oscuro.png';

export interface CapturaApp {
  id: string;
  etiqueta: string;
  titulo: string;
  descripcion: string;
  alt: string;
  claro: ImageMetadata;
  oscuro: ImageMetadata;
}

export const CAPTURA_HERO: CapturaApp = {
  id: 'pos',
  etiqueta: 'Punto de venta',
  titulo: 'Mostrador pensado para teclado y lector',
  descripcion:
    'Buscá con F2, escaneá el código y cobrá con F12 sin perder el total de vista.',
  alt: 'Pantalla de Punto de venta de Versori Stock mostrando catálogo de productos, carrito en curso y botón Cobrar con atajo F12',
  claro: posClaro,
  oscuro: posOscuro,
};

export const CAPTURAS_GALERIA: readonly CapturaApp[] = [
  {
    id: 'tablero',
    etiqueta: 'Tablero del día',
    titulo: 'Tu turno y lo pendiente en una vista',
    descripcion:
      'Efectivo en el cajón, vendido hoy, productos bajo mínimo y compras por recibir apenas abrís.',
    alt: 'Pantalla de Inicio de Versori Stock con resumen del turno de caja, alertas de stock bajo y ventas del día',
    claro: tableroClaro,
    oscuro: tableroOscuro,
  },
  {
    id: 'productos',
    etiqueta: 'Productos y stock',
    titulo: 'Catálogo con precios, códigos y saldos',
    descripcion:
      'Administrá artículos, códigos de barras, costos, IVA y alertas de stock mínimo.',
    alt: 'Pantalla de Productos de Versori Stock con listado de artículos, precios en pesos argentinos y estados de stock',
    claro: productosClaro,
    oscuro: productosOscuro,
  },
  {
    id: 'ventas',
    etiqueta: 'Ventas',
    titulo: 'Historial claro del mostrador',
    descripcion:
      'Buscá comprobantes por número o cliente, consultá medios de pago, reimprimí tickets o anulá con permiso.',
    alt: 'Pantalla de Ventas de Versori Stock mostrando historial de ventas confirmadas con fecha, cliente, medio de pago e importe',
    claro: ventasClaro,
    oscuro: ventasOscuro,
  },
  CAPTURA_HERO,
];
