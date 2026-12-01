M507.tr(338, {
  title: "Movimiento paralelo con la barra de radio arriba",
  lede: "El extremo de un balancín que oscila se mueve en una curva, pero un vástago de pistón debe subir y bajar en línea recta. Aquí una barra corta está articulada al extremo del balancín y una barra de radio sobre el balancín sujeta su extremo superior. El extremo inferior de la barra corta sube y baja entonces casi en línea recta.",
  alt: "Un balancín largo y cónico articulado a la izquierda, con su extremo derecho inclinado hacia abajo. Una barra corta amarilla está articulada en el extremo del balancín. Su extremo superior lo sujeta una barra de radio naranja que sube en pendiente hasta un pasador fijo sobre el balancín. Un vástago rojo de pistón cuelga del extremo inferior de la barra corta hacia un cilindro transparente, y una línea oscura muestra el camino de su extremo superior.",
  parts: {
    beam: { name: "Balancín", note: "Oscila arriba y abajo en torno a su articulación, a la izquierda. Su extremo se mueve en una curva que se dobla hacia la izquierda." },
    link: { name: "Barra corta", note: "Articulada en el extremo del balancín. Su extremo superior lo sujeta la barra de radio y el vástago del pistón cuelga de su extremo inferior." },
    radius: { name: "Barra de radio", note: "Gira en torno a un pasador fijo sobre el balancín. Retiene el extremo superior de la barra corta, así que la barra se inclina al oscilar el balancín." },
    piston: { name: "Vástago del pistón", note: "Cuelga del extremo inferior de la barra corta y baja hacia el cilindro. Fíjate en su extremo superior: la línea oscura es su camino." }
  },
  controls: { amp: { label: "Oscilación del balancín", presets: { 8: "Pequeña", 16: "Como en el dibujo", 20: "Grande" } } },
  readouts: { off: "Desvío", y: "Pistón" },
  closed: "Cilindro",
  how: [
    "El extremo del balancín se mueve en una curva. En lo alto y en lo bajo de su oscilación se mueve hacia la izquierda, hacia la articulación. La barra corta lo acompaña, pero la barra de radio sujeta su extremo superior sobre una curva propia.",
    "La barra de radio es más corta que el balancín, así que su curva es más cerrada. Eso inclina la barra corta. En lo alto y en lo bajo de la oscilación, el extremo inferior de la barra se desplaza hacia la derecha. Eso compensa justo que el extremo del balancín se mueva a la izquierda. Así, el extremo inferior de la barra sube y baja casi en línea recta, y ahí cuelga el vástago del pistón.",
    "La línea solo es casi recta. Mira la lectura Desvío. Prueba Pequeña, luego Grande, y mira cómo el camino oscuro se abre en un delgado ocho. Elige Cerrado para ver el cilindro tal como se ve por fuera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El cilindro, el pistón, los postes y cojinetes, el suelo y todos los tamaños son inventados. El balancín oscila de un lado a otro como si lo moviera una manivela en su extremo lejano, que se quitó. La barra de radio está puesta detrás del balancín para que su pasador fijo quede libre del balancín. El extremo inferior de la barra corta se colocó donde la línea sale más recta para estas longitudes.",
  text: "Otra modificación, en la que la barra de radio está colocada sobre el balancín."
});
