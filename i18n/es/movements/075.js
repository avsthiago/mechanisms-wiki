M507.tr(75, {
  title: "Uña sobre una barra oscilante",
  lede: "Una varilla sube y baja, y una rueda dentada gira a pasos. Una barra en el eje de la rueda oscila de un lado a otro, y un dedo en su extremo empuja los dientes. La rueda solo gira en un sentido.",
  alt: "Una rueda grande con muchos dientes inclinados. Una barra gira sobre su centro, con un brazo largo hacia arriba a la izquierda y uno corto hacia abajo a la derecha. Una varilla vertical cuelga del brazo corto. Un dedo en el extremo del brazo largo descansa en los dientes, y un segundo dedo, en un pasador fijo, descansa en los dientes arriba a la derecha.",
  parts: {
    rod: { name: "Varilla y disco de manivela", note: "Una manivela pequeña, abajo, mueve la varilla hacia arriba y hacia abajo. La varilla tira y empuja del brazo corto de la barra." },
    wheel: { name: "Rueda de trinquete", note: "Una rueda con dientes inclinados, llamada trinquete. Fíjate en el diente rojo para ver cómo avanza paso a paso." },
    pawl: { name: "Uña", note: "Un dedo en el extremo de la barra, llamado uña. Empuja un diente al ir hacia delante y resbala sobre los dientes al volver." },
    bar: { name: "Brazo oscilante", note: "Gira suelto sobre el eje de la rueda. La varilla lo mece de un lado a otro." },
    click: { name: "Uña de retención", note: "Un segundo dedo en un pasador fijo, llamado uña de retención. Deja que la rueda gire hacia delante y le impide resbalar hacia atrás." }
  },
  controls: { stroke: { label: "Recorrido de la varilla", options: { short: "Corto", mid: "Medio", long: "Largo" } } },
  speed: { label: "Velocidad de la manivela", unit: " rpm" },
  readouts: { strokes: "Recorridos", teeth: "Rueda" },
  how: [
    "La manivela de abajo mueve la varilla hacia arriba y hacia abajo. La varilla mece la barra sobre el eje de la rueda. El brazo largo de la barra oscila de un lado a otro sobre la parte alta de la rueda.",
    "Cuando el brazo oscila hacia delante, la uña de su extremo empuja un diente y la rueda gira con ella. Cuando el brazo vuelve, la uña resbala por los dientes inclinados y cae en un hueco nuevo. La uña de retención del pasador fijo impide que la rueda sea arrastrada hacia atrás.",
    "La rueda solo se mueve en la oscilación hacia delante, así que gira a pasos. Prueba Corto. La uña nunca llega más allá del siguiente diente, así que la rueda se detiene tras un empujón. Luego prueba Medio y Largo, y cuenta los dientes de cada recorrido."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown muestra la varilla cortada debajo de la rueda, así que se añadió una manivela pequeña para moverla. La placa, la base, los pasadores, los tamaños y el número de dientes son inventados. La uña y la uña de retención están dibujadas como dedos rectos en vez de los curvos de Brown.",
  values: { " tooth": " diente", " teeth": " dientes" },
  text: "El movimiento rectilíneo alternativo de la varilla, C, transmite un movimiento circular intermitente a la rueda, A, por medio de la uña, B, en el extremo de la barra vibratoria, D."
});
