M507.tr(376, {
  title: "Rueda de pisar para un caballo",
  lede: "Un caballo camina dentro de una rueda grande, como un hámster en su rueda, pero nunca llega a ninguna parte. Su peso hace girar la rueda, y la rueda hace girar un eje que puede mover una máquina.",
  alt: "Una rueda grande de madera vista de frente, con un enrejado de barras cruzadas. Dentro, un caballo camina cuesta arriba por el suelo en el lado izquierdo mientras la rueda gira bajo sus patas. Un eje va desde el centro de la rueda hasta un engranaje en la parte de atrás.",
  parts: {
    horse: { name: "Caballo", note: "Camina cuesta arriba por el suelo en un lado de la rueda. Su peso es lo que hace girar la rueda." },
    wheel: { name: "Rueda de pisar", note: "Un tambor con un suelo de madera dentro. La franja roja del suelo te deja ver lo rápido que da vueltas." },
    shaft: { name: "Eje", note: "Gira con la rueda. El engranaje de su extremo puede mover una bomba, un molino o una sierra." }
  },
  controls: { pos: { label: "Dónde está el caballo", presets: { "15": "Abajo", "40": "A mitad de la subida", "60": "Bien arriba" } } },
  speed: { label: "Velocidad de la rueda" },
  readouts: { w: "Rueda", v: "Paso del caballo", t: "Fuerza de giro" },
  how: [
    "El caballo camina cuesta arriba por el suelo inclinado del lado izquierdo de la rueda. Cada paso empuja el suelo hacia atrás y hacia abajo, así que la rueda gira y el caballo se queda más o menos en el mismo lugar. Mira cómo da vueltas la franja roja del suelo.",
    "La fuerza de giro viene del peso del caballo. En el punto más bajo de la rueda, el peso empuja recto hacia abajo y no hace girar nada. Cuanto más arriba en el lado está el caballo, más tira el peso hacia un lado, y con más fuerza gira la rueda. La rueda gira tan rápido como camina el caballo.",
    "Pon el caballo abajo, luego a mitad de la subida, luego bien arriba, y mira cómo cambia la fuerza de giro. Después sube la velocidad de la rueda y verás que las patas del caballo la siguen."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown muestra solo la rueda, sus barras y el caballo. Las tablas del suelo, los pernos del borde, el eje, sus dos cojinetes, el engranaje y la base se inventaron. El caballo tiene una forma simple, hecha de bloques, y su tamaño, su peso y su paso también se inventaron. El caballo siempre se queda en el lugar que elijas y camina de forma constante.",
  values: {},
  text: "Rueda de pisar para un caballo, movida por el peso de un animal que intenta subir por un lado de su interior; se ha usado para mover las ruedas de paletas de transbordadores y para otros fines con caballos. En tiempos antiguos también se empleaba el perro de asador en una rueda así para dar vueltas a la carne mientras se asaba en un asador."
});
