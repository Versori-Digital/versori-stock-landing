/** Texto de /privacidad. Si cambia qué guarda la nube, se cambia acá. */
export const ACTUALIZADA = 'diciembre de 2026';

export interface Seccion {
  titulo: string;
  parrafos?: readonly string[];
  puntos?: readonly string[];
}

export const PRIVACIDAD: readonly Seccion[] = [
  {
    titulo: 'Quién es responsable',
    parrafos: [
      'Versori Stock es un sistema de gestión y punto de venta de Versori Digital. Esta política explica qué datos guardamos cuando usás la aplicación de la caja y la web de tu negocio, para qué los usamos y cómo pedir que se borren.',
    ],
  },
  {
    titulo: 'Qué queda en tu computadora',
    parrafos: [
      'La caja guarda el negocio en la computadora donde está instalada y funciona sin internet. A nuestra nube sólo llega lo que se detalla abajo, cuando conectás la caja a tu cuenta.',
    ],
  },
  {
    titulo: 'Qué guardamos en la nube',
    puntos: [
      'Tu cuenta: email, nombre y contraseña. La contraseña no se guarda como texto: sólo una huella que permite comprobarla.',
      'Tu comercio: razón social, CUIT, sucursales, cajas y plan.',
      'La actividad de tus cajas, si tenés activados los reportes en la web: ventas, productos, movimientos de caja, compras, cuentas corrientes y comprobantes, con los nombres de vendedores, clientes y proveedores. No incluye el documento, teléfono, email ni dirección de tus clientes.',
      'La facturación electrónica: tu certificado de ARCA, cifrado, y los datos de cada comprobante que se envía a ARCA, incluido el documento del comprador cuando la factura lo lleva.',
      'Los cobros con Mercado Pago: las credenciales de tu cuenta, cifradas, y lo que Mercado Pago nos informa de cada cobro, como el importe y el estado.',
      'Las copias de respaldo que sube tu caja. Se guardan cifradas y contienen toda la información de la caja. La clave la administra Versori, para que puedas restaurarlas desde otro equipo.',
      'Datos técnicos: dirección IP, fecha y registros de errores, para que el servicio funcione y sea seguro.',
    ],
  },
  {
    titulo: 'Si entrás con Google',
    parrafos: [
      'Google nos comparte tu email, tu nombre y un identificador de tu cuenta. Los usamos sólo para crear tu cuenta de Versori Stock y dejarte entrar.',
      'No accedemos a tu Gmail, tu Drive ni tus contactos. No usamos esos datos para publicidad, no los vendemos y no los compartimos, salvo con los proveedores que alojan el servicio.',
    ],
  },
  {
    titulo: 'Para qué usamos los datos',
    puntos: [
      'Darte el servicio: la cuenta, los reportes, los respaldos, la facturación y los cobros.',
      'Mandarte los emails de tu cuenta: códigos, avisos de seguridad y del servicio.',
      'Ayudarte cuando pedís soporte, y detectar fallas o usos indebidos.',
    ],
  },
  {
    titulo: 'Con quién se comparten',
    parrafos: [
      'No vendemos ni alquilamos datos. Los comparten con nosotros, o los reciben, sólo quienes hacen falta para que el servicio funcione:',
    ],
    puntos: [
      'Amazon Web Services (servidor en Brasil y envío de emails).',
      'Cloudflare (red, protección y almacenamiento de respaldos).',
      'Sentry y Grafana (registro de errores y funcionamiento).',
      'ARCA y Mercado Pago, cuando facturás o cobrás con ellos.',
      'Google, si elegís entrar con tu cuenta de Google.',
      'Las autoridades, cuando una ley o una orden judicial lo exijan.',
    ],
  },
  {
    titulo: 'Los datos de tus clientes',
    parrafos: [
      'Lo que cargás sobre tus clientes y proveedores es tuyo, y vos sos responsable de tener derecho a usarlo. Nosotros lo tratamos sólo para darte el servicio.',
    ],
  },
  {
    titulo: 'Cuánto tiempo se guardan',
    parrafos: [
      'Mientras tengas la cuenta. Si pedís la baja, borramos los datos, salvo los que una ley nos obligue a conservar.',
    ],
  },
  {
    titulo: 'Cookies',
    parrafos: [
      'La web de tu negocio usa una cookie para mantener tu sesión iniciada. No usamos cookies de publicidad.',
    ],
  },
  {
    titulo: 'Tus derechos',
    parrafos: [
      'Podés pedir ver, corregir o borrar tus datos escribiendo al email de abajo (Ley 25.326 de Protección de los Datos Personales).',
      'La Agencia de Acceso a la Información Pública, órgano de control de la Ley 25.326, atiende las denuncias y reclamos de quienes consideren afectados sus derechos.',
    ],
  },
  {
    titulo: 'Cambios',
    parrafos: [
      'Si cambiamos algo importante de esta política, te avisamos por email o en la web de tu negocio.',
    ],
  },
];
