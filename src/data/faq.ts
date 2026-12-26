export interface PreguntaFrecuente {
  pregunta: string;
  respuesta: string;
}

export const PREGUNTAS_FRECUENTES: readonly PreguntaFrecuente[] = [
  {
    pregunta: '¿Necesito internet para vender?',
    respuesta:
      'No. Vendés, cobrás y facturás sin conexión. Internet hace falta para el QR de Mercado Pago, la web del dueño y las copias en la nube.',
  },
  {
    pregunta: '¿Puedo traer mis productos?',
    respuesta:
      'Sí. Bajás la plantilla, pegás tu lista con precios y stock, y la subís. Antes de guardar ves qué entra y qué tiene errores.',
  },
  {
    pregunta: '¿Y si se rompe la computadora?',
    respuesta: 'Instalás Versori Stock en otra, recuperás la última copia y seguís.',
  },
  {
    pregunta: '¿Sirve mi lector de código de barras?',
    respuesta:
      'Sí, si se conecta por USB y escribe como un teclado, que es lo que hacen casi todos.',
  },
  {
    pregunta: '¿Me ayudan a empezar?',
    respuesta: 'Sí. Nos escribís por WhatsApp y lo dejamos andando con vos.',
  },
];
