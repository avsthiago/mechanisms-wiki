M507.tr(343, {
  title: "Movimiento paralelo para una máquina vertical",
  lede: "En esta máquina vertical la manivela está en lo alto del armazón, justo sobre el cilindro. El extremo superior del vástago del pistón lo sujeta una pequeña pieza oscilante con dos barras de radio, una a cada lado del armazón. Mantienen el vástago subiendo y bajando casi en línea recta.",
  alt: "Un armazón alto y transparente con dos columnas y una plataforma arriba. Una manivela en la plataforma mueve una biela larga hacia abajo hasta una pequeña pieza oscilante amarilla. Dos barras de radio naranjas unen los extremos de la pieza oscilante con ménsulas en las columnas izquierda y derecha. Un vástago rojo de pistón cuelga de la parte media de la pieza oscilante hacia un cilindro, y un gran volante de inercia gira detrás del armazón. Una línea oscura muestra el camino del extremo superior del vástago.",
  parts: {
    crank: { name: "Manivela y biela", note: "La manivela y el volante de inercia giran en lo alto del armazón. La biela une la manivela con la parte media de la pieza oscilante." },
    link: { name: "Pieza oscilante", note: "Una barra corta sobre el vástago del pistón. Se inclina de un lado a otro mientras el pistón sube y baja." },
    radius: { name: "Barras de radio", note: "Dos barras de la misma longitud, una de cada columna. Una sujeta el extremo superior de la pieza oscilante y la otra su extremo inferior." },
    piston: { name: "Vástago del pistón", note: "Cuelga de la parte media de la pieza oscilante hacia el cilindro. Fíjate en el pasador rojo de su extremo superior: la línea oscura es su camino." }
  },
  controls: { rc: { label: "Carrera", presets: { 12: "Corta", 22: "Como en el dibujo", 28: "Larga" } } },
  readouts: { off: "Hacia el lado", y: "Pistón" },
  closed: "Cilindro",
  how: [
    "La barra de radio izquierda sujeta el extremo superior de la pieza oscilante. La derecha sujeta su extremo inferior. Cada barra se mueve en una curva, así que su extremo se desplaza hacia su propia columna en lo alto y en lo bajo de la carrera.",
    "Un extremo de la pieza oscilante es tirado hacia la izquierda y el otro hacia la derecha, en la misma medida. La parte media se queda donde está hacia los lados. Ahí cuelga el vástago del pistón, así que sube y baja casi en línea recta. La pieza solo se inclina.",
    "La línea solo es casi recta, y menos cuanto más se mueven las barras. Mira la lectura Hacia el lado. Prueba Corta, luego Larga, y mira el camino oscuro. Elige Cerrado para ver el cilindro tal como se ve por fuera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La manivela está dibujada más corta que en la figura de Brown, porque las barras de radio no podrían seguir una carrera tan larga. Las dos barras de radio tienen la misma longitud; las ménsulas, el suelo, el cilindro y todos los tamaños son inventados, y el volante de inercia está puesto detrás del armazón. Las otras carreras se añadieron para comparar.",
  text: "Movimiento paralelo para una máquina vertical. A, A, son barras de radio conectadas por un extremo con el armazón y por el otro con una pieza vibrante sobre el vástago del pistón."
});
