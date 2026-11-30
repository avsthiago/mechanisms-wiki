M507.tr(334, {
  title: "Movimiento paralelo de cremallera y segmento",
  lede: "Una fila recta de dientes, llamada cremallera, está fija al vástago del pistón. Engrana con una fila curva de dientes del balancín. Al oscilar el balancín, hace rodar la cremallera recta hacia arriba y hacia abajo, sin ningún balanceo lateral.",
  alt: "Un balancín inclinado sobre un pasador a la derecha, con una gran fila curva de dientes en su extremo izquierdo. Los dientes engranan con una cremallera vertical que tiene un rodillo apretando su parte trasera. Una cadena sobre un arco curvo en la parte media del balancín sostiene una varilla de bomba. El extremo inferior de la cremallera entra en un cilindro transparente.",
  parts: {
    beam: { name: "Balancín", note: "Oscila sobre un pasador cerca de su extremo derecho. Lleva el segmento dentado y el arco curvo." },
    segment: { name: "Segmento dentado", note: "Una fila curva de dientes, parte de un gran engranaje centrado en el pasador del balancín. Hace subir y bajar la cremallera." },
    rack: { name: "Cremallera y vástago del pistón", note: "Una fila recta de dientes sobre el vástago del pistón. Fíjate en su trazo rojo: una línea recta." },
    roller: { name: "Rodillo", note: "Gira sobre un pasador fijo detrás de la cremallera. Mantiene la cremallera contra los dientes del segmento." },
    chain: { name: "Cadena y varilla de bomba", note: "Una cadena se apoya en el arco curvo y sostiene la varilla de bomba. Se desenrolla del arco al oscilar el balancín, así que la varilla cuelga recta." }
  },
  controls: { swing: { label: "Oscilación del balancín", presets: { 10: "Corta", 20: "Normal", 25: "Larga" } } },
  readouts: { beam: "Balancín", rack: "Cremallera", pump: "Varilla de bomba" },
  closed: "Cilindro",
  how: [
    "Mira la fila curva de dientes del balancín. Rueda sobre la cremallera recta como una rueda sobre un riel. La cremallera, y el vástago del pistón bajo ella, suben y bajan en línea recta. Su trazo rojo es una línea perfecta.",
    "Los dientes empujan la cremallera hacia un lado además de a lo largo. Un rodillo presiona la parte trasera de la cremallera y recibe ese empuje, así que la cremallera sigue engranada. El arco curvo de la parte media del balancín hace el mismo trabajo para la varilla de bomba con una cadena que se enrolla y se desenrolla en él.",
    "La varilla de bomba cuelga más cerca del pasador del balancín que la cremallera, así que recorre menos camino. Prueba una oscilación corta y una larga, y compara cuánto se mueve cada varilla. Elige Cerrado para ver el cilindro tal como se ve por fuera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown marca el arco pero no dice qué cuelga de él; aquí sostiene una varilla de bomba con una cadena. Se añadieron el cilindro, el suelo, las patas bajo la viga transversal, el poste bajo el pasador del balancín y el soporte del rodillo. El tamaño de los dientes se eligió para que encaje con el dibujo. El dibujo muestra el balancín en lo alto de su oscilación. Oscila de forma pareja, como lo haría la máquina.",
  text: "Muestra un movimiento paralelo usado en algunas de las antiguas máquinas de balancín de simple efecto. El vástago del pistón se forma con una cremallera recta que engrana con un segmento dentado del balancín. La parte trasera de la cremallera trabaja contra un rodillo, A."
});
