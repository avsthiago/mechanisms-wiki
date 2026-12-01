M507.tr(175, {
  title: "Una vuelta por cada carrera",
  lede: "El pistón de una máquina empuja una varilla de ida y vuelta. Cada empujón, hacia dentro o hacia fuera, es una carrera. Este mecanismo hace girar un eje exactamente una vez por cada carrera. Una manivela simple lo haría girar solo una vez por cada dos carreras.",
  alt: "Un armazón alto con una torre con ranura a la derecha. Un brazo de manivela gira arriba a la izquierda, y un círculo punteado tenue muestra el recorrido de su clavija. Una varilla va desde la clavija hasta un bloque que se desliza arriba y abajo en una guía a la derecha. Detrás del armazón, un engranaje grande y uno pequeño con un brazo rojo unen los dos.",
  parts: {
    wheel: { name: "Manivela grande", note: "Un engranaje grande detrás del armazón con un brazo delante. La clavija del brazo recorre el círculo punteado. La empuja la varilla. Gira una vez por cada dos carreras." },
    crank: { name: "Manivela pequeña", note: "Un engranaje pequeño detrás del armazón con un brazo rojo en su parte de atrás. Tiene la mitad de dientes, así que gira el doble de rápido. Fíjate en el brazo rojo. Gira una vez por cada carrera." },
    rod: { name: "Biela", note: "Una barra plana desde la clavija de la manivela grande hasta el bloque deslizante. Se balancea un poco al girar la manivela." },
    block: { name: "Bloque del pistón", note: "El bloque representa el extremo de la varilla del pistón. Solo puede deslizarse arriba y abajo por la ranura de la torre alta." }
  },
  readouts: { st: "Carreras", cr: "Manivela" },
  how: [
    "El bloque sube y baja. La varilla hace girar la manivela grande. Dos engranajes detrás del armazón, uno grande y uno pequeño, unen la manivela grande con la roja pequeña. Míralos desde la vista 3d.",
    "El engranaje grande tiene el doble de dientes que el pequeño, así que la manivela pequeña da dos vueltas por cada vuelta de la grande. La manivela grande gira una vez por cada dos carreras. Así la manivela roja pequeña gira una vez por cada carrera.",
    "Mira las lecturas. Cada vez que el bloque llega arriba o abajo, la cuenta de carreras sube uno. La cuenta de la manivela sube uno al mismo tiempo."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown muestra una manivela, un círculo punteado, una varilla y una ranura. No muestra cómo se consigue una vuelta por carrera. Los dos engranajes detrás del armazón, que duplican las vueltas, son inventados. También lo son la manivela roja pequeña, la base, el panel de la ventana y todas las medidas. La ranura está cortada en la torre como se dibuja. La varilla es más larga y la ranura está más cerca que en el dibujo, para que la varilla pueda llegar a la clavija en toda la vuelta.",
  values: { " stroke": " carrera", " strokes": " carreras", " turns": " vueltas" },
  text: "Un medio de dar una revolución completa a la manivela de una máquina por cada carrera del pistón."
});
