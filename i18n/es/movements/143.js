M507.tr(143, {
  title: "Tornillo sin fin deslizante y recorrido",
  lede: "Un eje que gira mueve un tornillo, llamado tornillo sin fin, que hace girar un engranaje, llamado rueda helicoidal. La rueda y el tornillo van juntos sobre un marco pequeño. Una varilla de la rueda a un poste fijo empuja el marco de un lado a otro. Un giro constante se convierte en un deslizamiento de ida y vuelta.",
  alt: "Un eje largo y horizontal sostenido por dos postes verticales, con una polea en su extremo izquierdo. Un tornillo corto está en el eje encima de un engranaje. Un marco pequeño sostiene los dos y se desliza sobre una barra. Una varilla une un pasador de la rueda con el poste de la derecha.",
  parts: {
    worm: { name: "Eje motor y tornillo sin fin", note: "La polea hace girar el eje largo. El tornillo sin fin se desliza por él pero está hecho para girar con él. Fíjate en las franjas rojas para ver cómo gira el eje." },
    wheel: { name: "Rueda helicoidal", note: "El tornillo sin fin hace girar esta rueda despacio. Un pasador cerca de su borde sujeta un extremo de la varilla. Fíjate en el diente rojo." },
    frame: { name: "Marco de recorrido", note: "Un marco pequeño que sostiene el tornillo sin fin y la rueda. Se desliza de un lado a otro por una barra del armazón fijo." },
    rod: { name: "Biela", note: "Una varilla desde el pasador de la rueda hasta el poste fijo de la derecha. Cuando el pasador da vueltas, la varilla empuja y tira del marco. Fíjate en la franja roja." }
  },
  controls: { pin: { label: "Pasador de la rueda", options: { "20": "Cerca del centro", "33": "A medio camino", "45": "Cerca del borde" } } },
  speed: { label: "Velocidad del eje" },
  readouts: { in: "Eje", wh: "Rueda", sl: "Marco" },
  how: [
    "Gira la polea y el eje largo hace girar el tornillo sin fin. El tornillo sin fin se desliza por el eje pero no puede girar sobre él, porque una chaveta de su cubo encaja en una ranura del eje. Su rosca empuja los dientes de la rueda, un diente por cada vuelta.",
    "La rueda y el tornillo sin fin están los dos en un marco pequeño que se desliza por una barra. La rueda tiene un pasador cerca del borde. Una varilla une ese pasador con el poste fijo de la derecha. Cuando la rueda gira, el pasador da vueltas y la varilla empuja y tira del marco.",
    "El tornillo sin fin es llevado con el marco, así que sigue a compás con la rueda. Prueba el pasador cerca del centro, luego cerca del borde, y compara cuánto se desliza el marco."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Los postes, la base, la barra, los tamaños, el número de dientes y los lugares del pasador son inventados. La chaveta y la ranura no están dibujadas; el tornillo sin fin simplemente gira con el eje. La rueda tiene dientes rectos lisos, como en el dibujo. Una rueda helicoidal real tiene dientes inclinados y huecos.",
  text: "Movimiento circular convertido en movimiento rectilíneo alternativo. El movimiento se transmite a través de la polea de la izquierda al eje del tornillo sin fin. El tornillo sin fin se desliza sobre el eje, pero está hecho para girar con él por medio de una ranura tallada en el eje y una chaveta en el cubo del tornillo. El tornillo sin fin es llevado por un pequeño marco de recorrido, que se desliza sobre una barra horizontal del armazón fijo, y el marco de recorrido lleva también la rueda dentada con la que engrana el tornillo. Un extremo de una biela está unido al armazón fijo a la derecha y el otro a una muñequilla sujeta en la rueda dentada. Al girar el eje del tornillo sin fin, el tornillo transmite un movimiento giratorio a la rueda, la cual, al girar, es obligada por la biela a hacer un movimiento alternativo de recorrido."
});
