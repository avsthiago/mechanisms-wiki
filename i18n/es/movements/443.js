M507.tr(443, {
  title: "Tornillo de Arquímedes movido por la corriente",
  lede: "Un tubo largo con una espiral dentro se inclina sobre una corriente. Una rueda de paletas en su extremo inferior gira con la corriente, y hace girar también el tubo. El agua sube por la espiral y sale por arriba.",
  alt: "Un tubo largo e inclinado con una espiral dentro, que va desde arriba a la izquierda hasta una corriente abajo a la derecha. Una rueda de paletas está fijada alrededor del extremo inferior, dentro del agua. Arriba a la izquierda, el agua sale del tubo a un depósito.",
  parts: {
    paddle: { name: "Rueda de paletas", note: "Tablas planas alrededor del extremo inferior. La corriente empuja las que están en el agua, y la rueda hace girar todo el tornillo." },
    screw: { name: "Espiral y eje", note: "Una hoja fina en espiral alrededor de un eje central. Gira con el tubo y lleva el agua hacia arriba." },
    tube: { name: "Tubo", note: "Un tubo transparente alrededor de la espiral. Su extremo inferior está en el agua." },
    mark: { name: "Marca roja", note: "Fíjate en ella para ver cómo gira el tubo." }
  },
  controls: { flow: { label: "Velocidad de la corriente", options: { low: "Lenta", high: "Rápida" } } },
  readouts: { rpm: "Tornillo", n: "Vertido" },
  closed: "Tubo",
  how: [
    "El extremo inferior del tubo está en el agua. La corriente empuja las paletas, así que la rueda de paletas y el tubo giran juntos. El agua llena la parte más baja del tubo, cerca del agua.",
    "La hoja en espiral gira con el tubo. Cada bolsa de agua se queda en el fondo del tubo, y la hoja que gira la mueve a lo largo de la pendiente. Mira cómo suben las bolsas azules, una tras otra, hasta el extremo de arriba. Allí caen al depósito.",
    "Prueba Lenta, luego Rápida. Cuenta cuántas bolsas se vierten en el mismo tiempo. Elige Cerrado para ver el tubo como es de verdad, sin transparencia."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Los dos cojinetes y sus postes, el depósito, el lecho de la corriente y el agua son inventados. El dibujo de Brown muestra una manivela sobre el extremo de arriba; no está. El número de vueltas de la espiral, el número de paletas y las velocidades se eligieron para que se vean bien. Las bolsas se dibujan como manchas de agua, no se calcularon a partir de un caudal real.",
  text: "Aplicación del tornillo de Arquímedes a la elevación de agua, siendo la corriente de alimentación la fuerza motriz. El eje oblicuo de la rueda tiene un conducto en espiral que lo atraviesa, cuyo extremo inferior está sumergido en el agua, y la corriente, al actuar sobre la rueda en su extremo inferior, produce su revolución, con la cual el agua es llevada hacia arriba de forma continua por el conducto en espiral y descargada por la parte superior."
});
