M507.tr(113, {
  title: "Piñón y cremallera",
  lede: "Un engranaje pequeño, llamado piñón, gira contra una barra recta con dientes, llamada cremallera. Cuando el engranaje gira, la barra se desliza. Cuando se empuja la barra, el engranaje gira. Cambia el giro en movimiento recto, o al revés.",
  alt: "Una mesa larga y plana está sobre dos rodillos redondos. Bajo la mesa cuelga una barra corta con dientes en su borde inferior. Un engranaje de abajo engrana con esos dientes y gira sobre un eje corto en una placa vertical.",
  parts: {
    pinion: { name: "Piñón", note: "El engranaje pequeño que gira. Sus dientes encajan en los huecos de la cremallera. Fíjate en la franja roja para verlo girar en un sentido y luego de vuelta." },
    rack: { name: "Cremallera y mesa", note: "Una barra con dientes a lo largo de su borde inferior, fijada bajo una mesa plana. Se desliza a izquierda y derecha. Fíjate en el bloque rojo de la mesa." },
    roller: { name: "Rodillos", note: "Dos rodillos redondos sostienen la mesa. Se quedan en su sitio y giran mientras la mesa se desliza sobre ellos." }
  },
  controls: { size: { label: "Tamaño del piñón", options: { small: "Pequeño", mid: "Mediano", large: "Grande" } } },
  readouts: { a: "Piñón", x: "Mesa" },
  how: [
    "El engranaje gira en un sentido y sus dientes empujan los dientes de la cremallera. La cremallera y la mesa que tiene encima se deslizan hacia un lado. Al final del vaivén el engranaje gira hacia atrás, y la mesa vuelve deslizándose.",
    "El engranaje y la cremallera se mueven juntos, diente a diente. Por cada diente que pasa por el punto de encuentro, la mesa avanza un diente. Así, un engranaje que da una vuelta hace que la mesa se deslice tanto como mide el borde del engranaje. Funciona en los dos sentidos. Empuja la mesa y el engranaje gira.",
    "Prueba Pequeño, luego Grande. El engranaje oscila lo mismo cada vez, pero fíjate en cuánto recorre el bloque rojo de la mesa."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown muestra la cremallera sobre una mesa que descansa en dos rodillos, con el engranaje debajo. La placa vertical y la base, la manera en que el engranaje oscila de un lado a otro, las medidas y el número de dientes son inventados. La elección del tamaño del engranaje se añadió para mostrar lo que cambia.",
  text: "Movimiento circular en rectilíneo, o viceversa, mediante piñón y cremallera."
});
