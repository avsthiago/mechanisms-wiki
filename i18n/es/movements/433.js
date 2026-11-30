M507.tr(433, {
  title: "Rueda hidráulica horizontal",
  lede: "La rueda está tumbada sobre un eje vertical. Un chorro de agua de un tubo inclinado golpea sus palas oblicuas y las empuja en círculo. El eje puede hacer girar una piedra de molino directamente, sin engranajes.",
  alt: "Una rueda hidráulica plana con palas oblicuas sobre un eje vertical que cuelga de una viga. Un chorro de agua de un tubo inclinado, arriba a la derecha, golpea las palas.",
  parts: {
    vane: { name: "Palas", note: "Tablas oblicuas alrededor de la rueda. El chorro las golpea y las empuja de lado." },
    shaft: { name: "Eje y cubo", note: "El eje vertical está sujeto arriba por una viga. Una placa plana abajo sujeta las palas." },
    mark: { name: "Marca roja", note: "Fíjate en ella para seguir una pala en su vuelta." }
  },
  controls: { flow: { label: "Caudal de agua", options: { low: "Bajo", high: "Alto" } } },
  readouts: { rpm: "Rueda", turns: "Vueltas" },
  how: [
    "El agua baja por un tubo inclinado y sale disparada como un chorro. El chorro golpea las palas de la parte delantera de la rueda. Cada pala está inclinada, así que el agua la empuja de lado, a lo largo del círculo.",
    "Cuando una pala se aleja, la siguiente recibe el chorro. El agua usada cae de los extremos de las palas al suelo. La rueda gira plana, y el eje que tiene encima gira con ella.",
    "Prueba un caudal bajo, luego uno alto. Mira el chorro y la velocidad de la rueda."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La viga, sus dos postes, el suelo, el soporte bajo el tubo y el agua son inventados. El número de palas y su inclinación se eligieron para que se vean bien. El agua se dibuja como gotas, y las velocidades de la rueda se eligieron para que se vean bien, no se calcularon a partir de un caudal real.",
  text: "Rueda hidráulica horizontal de alimentación superior."
});
