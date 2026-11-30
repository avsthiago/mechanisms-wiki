M507.tr(340, {
  title: "Movimiento paralelo con pilar oscilante",
  lede: "Este balancín no tiene pivote fijo. Se apoya en lo alto de un pilar que oscila de un lado a otro sobre un pasador en su pie. Una barra de radio corta sujeta el balancín, y el extremo del balancín sube y baja casi en línea recta, así que el vástago del pistón puede colgar recto de él.",
  alt: "Un balancín largo y cónico se apoya en lo alto de un pilar amarillo y alto que oscila sobre un pasador en el suelo. Una barra de radio naranja corta une el balancín con una ménsula en una pared a la derecha. Un vástago rojo de pistón cuelga del extremo derecho del balancín hacia un cilindro transparente, y una barra violeta cuelga del extremo izquierdo. Una línea oscura muestra el camino del extremo superior del vástago.",
  parts: {
    beam: { name: "Balancín", note: "Se apoya en lo alto del pilar. Se inclina arriba y abajo, y el pilar deja que su parte media se deslice un poco hacia el lado." },
    pillar: { name: "Pilar oscilante", note: "Se apoya en un pasador en el suelo y oscila de un lado a otro. Su extremo superior lleva el balancín." },
    radius: { name: "Barra de radio", note: "Gira en torno a un pasador fijo en la ménsula de la pared. Sujeta el balancín entre su parte media y el extremo del pistón." },
    piston: { name: "Vástago del pistón", note: "Cuelga del extremo derecho del balancín hacia el cilindro. Fíjate en el pasador rojo de su extremo superior: la línea oscura es su camino." },
    crankrod: { name: "Barra a la manivela", note: "Cuelga del extremo izquierdo del balancín. En una máquina real baja hasta la manivela." }
  },
  controls: { amp: { label: "Oscilación del balancín", presets: { 14: "Pequeña", 28: "Como en el dibujo", 32: "Grande" } } },
  readouts: { off: "Desvío", y: "Pistón" },
  closed: "Cilindro",
  how: [
    "El balancín no tiene pivote fijo. Su parte media se apoya en un pilar que puede oscilar sobre un pasador en el suelo. Cuando el balancín se inclina, la barra de radio tira de él y el pilar se inclina un poco para dejar que la parte media del balancín se mueva hacia los lados.",
    "Si el balancín tuviera un pivote fijo, su extremo se movería en una curva y tiraría del vástago del pistón hacia un lado. Aquí, cuando el extremo sube o baja, la barra de radio y el pilar desplazan todo el balancín hacia el lado justo lo necesario. Así, el extremo del pistón sube y baja casi en línea recta, incluso cuando el balancín se inclina mucho.",
    "Mira cómo el extremo superior del pilar se mueve hacia el lado al inclinarse el balancín. Luego mira la lectura Desvío. Prueba Pequeña, luego Grande, y mira lo poco que cambia. Elige Cerrado para ver el cilindro tal como se ve por fuera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El cilindro, la pared, los cojinetes, el suelo y todos los tamaños son inventados. El balancín oscila de un lado a otro como si lo moviera la manivela, que se quitó, así que la barra del extremo izquierdo solo cuelga. La barra de radio está articulada un poco más cerca del pilar que en el dibujo, lo que hace la línea más recta.",
  text: "Otro movimiento paralelo. Balancín, D, C, con soporte de pilar oscilante, B, F, que vibra desde el centro, F. El vástago del pistón está conectado en C. La barra de radio, E, A, produce el movimiento paralelo."
});
