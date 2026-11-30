M507.tr(333, {
  title: "Movimiento paralelo especial",
  lede: "Un balancín se apoya en dos soportes oscilantes en lugar de un pasador fijo. Al oscilar, su extremo lejano se desliza a lo largo de una línea casi recta. Ese extremo puede mover un vástago de pistón sin ninguna otra guía.",
  alt: "Un balancín largo e inclinado. Un eslabón desde un pasador fijo a la izquierda lo sujeta por la mitad, y un poste corto oscilante a la derecha sujeta su extremo inferior. Un vástago de pistón cuelga del extremo superior del balancín hacia un cilindro inclinado y transparente. Abajo, una barra cuelga de la parte media del balancín hasta una palanca que oscila sobre el mismo pasador que el poste.",
  parts: {
    beam: { name: "Balancín", note: "No tiene pasador fijo propio. Cuelga entre el eslabón de radio y el poste oscilante, así que sus dos extremos se mueven." },
    radius: { name: "Eslabón de radio", note: "Gira sobre un pasador fijo a la izquierda y lleva la parte media del balancín siguiendo una curva." },
    post: { name: "Poste oscilante", note: "Un poste corto sobre un pasador fijo. Su extremo superior sujeta el extremo inferior del balancín y lo deja deslizarse casi en línea recta hacia los lados." },
    drive: { name: "Palanca y barra inferiores", note: "Una barra desde la parte media del balancín hasta una palanca sobre el pasador del poste. Siguen al balancín y podrían pasar su oscilación a una bomba o a una manivela." },
    rod: { name: "Vástago del pistón", note: "Cuelga del extremo superior del balancín. Fíjate en que su trazo rojo se mantiene recto." }
  },
  controls: { swing: { label: "Oscilación del eslabón", presets: { 6: "Corta", 15: "Normal", 18: "Larga" } } },
  readouts: { beam: "Balancín", off: "Desvío", worst: "Máximo" },
  closed: "Cilindro",
  how: [
    "Mira el extremo superior del balancín. Su trazo rojo es una línea recta inclinada, aunque ninguna guía lo sujeta. El extremo inferior del balancín se desliza casi en línea recta hacia los lados sobre el poste oscilante.",
    "La parte media del balancín está casi tan lejos del pasador fijo como de cada extremo del balancín. Así, los dos extremos y el pasador fijo se mantienen cerca de un mismo círculo alrededor de la parte media. Cuando un extremo se desliza a lo largo de una línea que pasa por ese círculo, el otro extremo tiene que moverse por la línea perpendicular a ella, que pasa por el pasador fijo. El extremo del poste oscila siguiendo una curva, no una línea, así que el camino solo es casi recto.",
    "La lectura Desvío muestra cuánto se aparta el vástago de su línea, en milímetros. Prueba una oscilación corta, luego una larga, y compara el error máximo. Elige Cerrado para ver el cilindro tal como se ve por fuera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown solo dice que se usa en casos particulares y no dice qué lo mueve ni qué hacen la barra y la palanca inferiores. Aquí el eslabón de radio oscila de forma pareja y la barra y la palanca inferiores simplemente lo siguen. La pequeña perilla a mitad de esa barra está dibujada como un collar. El pasador del poste oscilante se movió un poco y el extremo superior del balancín se hizo algo más largo, para que la línea salga lo más recta posible. Se añadieron el cilindro, el suelo y los cojinetes de los pasadores fijos. El dibujo muestra el balancín en lo alto de su oscilación.",
  text: "Un movimiento paralelo usado solo en casos particulares."
});
