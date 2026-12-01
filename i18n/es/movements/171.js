M507.tr(171, {
  title: "Inversión de marcha de una máquina oscilante",
  lede: "Dos varillas, cada una movida por su propia excéntrica, balancean un eslabón curvo. Un bloque del eslabón mueve una corredera, y la corredera mueve la válvula de la máquina. Si pones el bloque en un extremo del eslabón, la máquina gira en un sentido, y si lo pones en el otro extremo, gira hacia atrás.",
  alt: "Arriba, un eje lleva dos discos redondos dentro de dos anillos. De cada anillo cuelga una varilla hasta los extremos de un eslabón curvo con ranura. Una manija sale del eslabón a la izquierda. Una varilla recta cuelga de un bloque de la ranura hasta un arco curvo con una ranura, alrededor de un cojinete redondo llamado muñón. Dos postes verticales guían el arco, y un brazo llega desde la izquierda hasta una clavija en su ranura.",
  parts: {
    disc: { name: "Discos excéntricos", note: "Dos discos redondos fijos en el eje, cada uno descentrado. Giran dentro de los anillos y empujan las varillas hacia arriba y hacia abajo." },
    rod: { name: "Varillas de las excéntricas", note: "Cada varilla tiene un anillo arriba que encaja alrededor de un disco. El otro extremo está unido con una clavija a un extremo del eslabón." },
    link: { name: "Eslabón con ranura", note: "Una barra curva con una ranura a lo largo. Las dos varillas la balancean. La manija de la izquierda la desplaza hacia un lado." },
    block: { name: "Bloque y varilla", note: "Un bloque va en la ranura del eslabón y lleva una varilla recta. Fíjate en él. Sigue a la varilla a la que esté más cerca." },
    slide: { name: "Corredera curva", note: "Un arco alrededor del muñón, con una ranura curva. Sube y baja entre dos postes cuando la varilla lo empuja." },
    arm: { name: "Brazo de la válvula", note: "Un brazo en el eje oscilante con una clavija en la ranura de la corredera. La clavija sube y baja con la corredera, y esto mueve la válvula." }
  },
  controls: { b: { label: "Bloque en la ranura", options: { "-1": "Extremo izquierdo", 0: "Medio", 1: "Extremo derecho" } } },
  readouts: { v: "Válvula", s: "Recorrido", d: "Máquina" },
  how: [
    "El eje hace girar dos discos redondos fijados descentrados, llamados excéntricas. Cada disco empuja su propia varilla hacia arriba y hacia abajo. Las dos varillas sujetan los extremos de un eslabón curvo, así que el eslabón se balancea. Fíjate en el bloque rojo.",
    "El bloque está en la ranura del eslabón y va sobre una varilla recta. Con el bloque en un extremo de la ranura, copia la varilla de ese extremo. Con él en el otro extremo, copia la otra varilla, y la válvula trabaja al revés. En el medio, las dos varillas se anulan y la válvula casi no se mueve. La varilla empuja una corredera curva, y una clavija en la ranura de la corredera lleva el movimiento a la válvula. La ranura está curvada alrededor del muñón, así que la máquina puede oscilar sin mover la clavija.",
    "Prueba Extremo izquierdo, luego Medio, luego Extremo derecho. Mira el bloque rojo y la lectura de la máquina."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El armazón, los postes, el pilar del eje oscilante, el tamaño de los discos y la manija del eslabón son inventados. La palanca de Brown se sale del dibujo, así que aquí es una manija corta fija al eslabón. El balanceo del cilindro sobre su muñón no se muestra. El brazo que mueve la válvula se dibuja recto.",
  values: { "Still": "Parada", "Forward": "Adelante", "Reverse": "Atrás" },
  text: "Movimiento de válvula e inversión de marcha usados en máquinas marinas oscilantes. Las dos varillas de las excéntricas dan un movimiento oscilante al eslabón con ranura, que mueve la corredera curva sobre el muñón. Dentro de la ranura de la corredera curva hay una clavija unida al brazo de un eje oscilante que da movimiento a la válvula. La curva de la ranura de la corredera es un arco de círculo descrito desde el centro del muñón, y como se mueve con el cilindro no interfiere con la carrera de la válvula. Las dos excéntricas y el eslabón son como los del movimiento de eslabón usado en las locomotoras."
});
