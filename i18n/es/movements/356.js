M507.tr(356, {
  title: "Máquina de Bohnenberger",
  lede: "Una bola pesada gira dentro de tres anillos, cada uno libre para girar dentro del siguiente. Por mucho que se gire o se incline el soporte, el eje de la bola que gira sigue apuntando en la misma dirección. Los barcos y los aviones usan la misma idea para seguir su rumbo.",
  alt: "Un gran anillo vertical sobre un soporte corto. Dentro, un segundo anillo gira sobre pivotes arriba y abajo. Dentro de ese, un tercer anillo gira sobre pivotes a sus lados y lleva una bola pesada en un eje.",
  parts: {
    outer: { name: "Anillo exterior y soporte", note: "La pieza que sujetarías. Aquí está sobre una bandeja que se gira y se inclina despacio." },
    mid: { name: "Anillo del medio", note: "Gira sobre dos pivotes del anillo exterior, uno arriba y otro abajo." },
    inner: { name: "Anillo interior", note: "Gira sobre dos pivotes del anillo del medio. Sujeta los dos extremos del eje de la bola." },
    ball: { name: "Bola", note: "Una bola pesada que gira sobre su eje. Fíjate en la punta roja del eje. Mientras la bola gira, la punta sigue apuntando en la misma dirección. La bola está dibujada girando mucho más despacio de lo que lo hace de verdad." }
  },
  speed: { label: "Velocidad del soporte", unit: " rpm" },
  controls: { spin: { label: "Bola", options: { on: "Girando", off: "Parada" } } },
  readouts: { s: "Soporte girado", a: "Eje girado" },
  how: [
    "Mira la punta roja del eje mientras el soporte gira y se inclina bajo ella. El soporte y el anillo exterior dan vueltas. La punta no los sigue. Sigue apuntando al mismo punto de la habitación.",
    "Los tres anillos giran sobre pivotes puestos en cruz unos respecto de otros. Entre ellos, dejan que el soporte se incline o gire en cualquier dirección sin torcer la bola. Y una bola que gira rápido mantiene su dirección a menos que algo la tuerza. Así, los anillos giran alrededor de la bola y la bola se queda como estaba.",
    "Prueba Parada. Una bola que no gira no tiene nada que la mantenga firme. El pequeño rozamiento de los pivotes basta para arrastrarla con el soporte. Luego ponla a girar otra vez y mira cómo la punta se queda quieta."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La bandeja, la forma en que se gira y se inclina, y todos los tamaños son inventados. Los pivotes se toman como perfectamente libres mientras la bola gira, así que el eje no deriva nada. Uno real deriva despacio. Con la bola parada, los anillos simplemente son llevados con el soporte. La bola está dibujada girando mucho más despacio de lo que lo hace de verdad.",
  text: "La máquina de Bohnenberger, que ilustra la misma tendencia de los cuerpos giratorios. Consta de tres anillos, A, A', A², colocados uno dentro del otro y conectados por pivotes en ángulo recto entre sí. El anillo más pequeño, A², contiene los cojinetes del eje de una bola pesada, B. Si se pone la bola en rápida rotación, su eje continuará en la misma dirección, sea cual sea la posición en que se coloquen los anillos; y el anillo, A², que la sostiene resistirá una presión considerable que tienda a desplazarlo."
});
