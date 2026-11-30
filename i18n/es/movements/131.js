M507.tr(131, {
  title: "Brazo con ranura y sector dentado",
  lede: "Un disco que gira tiene un pasador que se desliza en una ranura larga. La ranura está hecha en un brazo que se balancea de un lado a otro. El brazo lleva una parte de un engranaje, llamada sector. Este empuja de lado a lado una barra recta con dientes, llamada cremallera.",
  alt: "Un disco redondo con un pasador rojo cerca del borde. El pasador está en una ranura larga de un brazo que apunta hacia arriba y a la derecha. El brazo se balancea sobre un pivote bajo el disco. Una pieza de engranaje en forma de abanico está unida al brazo y engrana con una barra dentada que está atravesada abajo sobre una varilla redonda.",
  parts: {
    disc: { name: "Disco", note: "El disco redondo gira a velocidad constante. Es la única pieza que se mueve por sí sola." },
    pin: { name: "Pasador de manivela", note: "El pasador rojo del disco. Se desliza arriba y abajo por la ranura mientras da vueltas. Fíjate en cómo empuja el brazo hacia cada lado." },
    arm: { name: "Brazo con ranura y sector", note: "El brazo y el abanico de dientes son una sola pieza. Se balancean juntos sobre un pivote." },
    rack: { name: "Cremallera", note: "La barra recta con dientes, sobre una varilla redonda que se desliza por dos bloques. Se mueve de un lado a otro. Fíjate en la banda roja de la varilla." }
  },
  controls: { r: { label: "Distancia del pasador al centro", presets: { "25": "Cerca", "40": "Media", "54": "Lejos" } } },
  readouts: { d: "Disco", a: "Sector", x: "Cremallera" },
  how: [
    "El disco da vueltas y vueltas. Su pasador rojo se desliza por la ranura y empuja el brazo hacia la izquierda y luego hacia la derecha. El brazo y el sector se balancean juntos, y los dientes del sector empujan los dientes de la cremallera.",
    "El disco gira dando la vuelta entera, pero el brazo solo oscila de un lado a otro. Por eso la cremallera no gira. Se desliza hacia un lado y luego vuelve. Cuanto más lejos del centro del disco está el pasador, más ancho es el balanceo del brazo, y más largo es el recorrido de la cremallera.",
    "Prueba Cerca, luego Lejos. Fíjate en la banda roja de la varilla, y mira cuánto recorre cada vez."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La placa de fondo, la base, el pasador del pivote, los dos bloques que sujetan la varilla, los tamaños y el número de dientes son inventados. Se quitaron las ventanas del sector. La elección de la distancia del pasador se añadió para mostrar qué cambia.",
  text: "Al hacer girar el disco que lleva la muñequilla de manivela, que trabaja en el brazo con ranura, se imparte un movimiento rectilíneo alternativo a la cremallera de abajo mediante la vibración del sector dentado."
});
