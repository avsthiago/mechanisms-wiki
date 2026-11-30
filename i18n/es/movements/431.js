M507.tr(431, {
  title: "Rueda hidráulica de alimentación inferior",
  lede: "Una corriente pasa por debajo de la rueda y empuja las tablas planas de abajo. La rueda gira con la corriente. No hace falta ninguna colina, solo un río que siga corriendo.",
  alt: "Una rueda hidráulica con tablas planas alrededor del borde, dentro de una corriente rápida. A la izquierda, una compuerta retiene una poza honda y deja pasar agua por debajo hacia la rueda.",
  parts: {
    float: { name: "Paletas", note: "Tablas planas que sobresalen del borde. La corriente empuja las de abajo." },
    frame: { name: "Llanta, radios y eje", note: "Dos aros y los radios sujetan las paletas. El eje lleva el giro hasta una máquina." },
    gate: { name: "Compuerta", note: "Una tabla que sube y baja. Al levantarla pasa más agua por debajo. Se mueve con las manivelas de arriba." },
    mark: { name: "Marca roja", note: "Fíjate en ella para seguir una paleta en su vuelta." }
  },
  controls: { flow: { label: "Caudal de agua", options: { low: "Bajo", high: "Alto" } } },
  readouts: { rpm: "Rueda", gate: "Compuerta" },
  how: [
    "A la izquierda, una compuerta retiene una poza honda. El agua se cuela por debajo de la compuerta y corre rápido por la corriente. Las paletas de la parte baja de la rueda se hunden en ella.",
    "La corriente empuja cada paleta mientras pasa. Eso hace girar toda la rueda. La rueda gira más despacio que el agua, porque se queda con una parte del empuje.",
    "Prueba un caudal bajo, luego uno alto. Mira cómo sube la compuerta y cómo se acelera la rueda."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El lecho de piedra, el muro del fondo que sujeta el eje, el marco de la compuerta y el agua son inventados. La velocidad de la rueda se eligió para que se vea bien: se mueve a la mitad de la velocidad de la corriente, y la compuerta y las manivelas se mueven juntas.",
  text: "Rueda hidráulica de alimentación inferior."
});
