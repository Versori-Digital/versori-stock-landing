export interface PreguntaFrecuente {
  pregunta: string;
  respuesta: string;
}

export const PREGUNTAS_FRECUENTES: readonly PreguntaFrecuente[] = [
  {
    pregunta: '¿Necesito Internet para usar Versori Stock?',
    respuesta:
      'No para vender, abrir o cerrar caja, controlar stock ni llevar cuentas corrientes: la base funciona de forma local en tu PC. Sí necesitás conexión para facturar con ARCA, cobrar con Mercado Pago QR y subir el backup a la nube.',
  },
  {
    pregunta: '¿Dónde quedan guardados mis datos?',
    respuesta:
      'En tu propia computadora, dentro de una base local. Si desinstalás la aplicación tus datos no se borran. Además podés activar backups automáticos en una carpeta local y en la nube.',
  },
  {
    pregunta: '¿Cómo se actualiza la aplicación?',
    respuesta:
      'Sola. Cuando hay una versión nueva la descarga en segundo plano sin molestar y la instala la próxima vez que cerrás Versori Stock, así nunca te corta una venta.',
  },
  {
    pregunta: '¿Cuánto cuesta?',
    respuesta:
      'Todavía estamos definiendo los planes. Si querés probar Versori Stock en tu comercio o conocer las novedades del lanzamiento, escribinos por WhatsApp o por correo y lo charlamos.',
  },
];
