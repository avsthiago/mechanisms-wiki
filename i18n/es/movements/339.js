M507.tr(339, {
  title: "Movimiento paralelo con extremo deslizante",
  lede: "En una máquina sin balancín, el vástago del pistón empuja una manivela situada sobre él. Su extremo superior debe seguir subiendo y bajando en línea recta. Aquí un extremo de una barra se desliza por una ranura recta y una barra de radio sujeta la parte media de la barra. El otro extremo de la barra se mueve entonces en una línea perfectamente recta.",
  alt: "Un armazón de máquina transparente en arco, con una manivela arriba y un cilindro abajo. Una barra amarilla va desde un bloque verde que se desliza por una ranura a la izquierda hasta el vástago rojo del pistón a la derecha. Una barra de radio naranja une la parte media de la barra amarilla con un pasador fijo en el armazón. Una línea oscura muestra el camino recto del extremo superior del vástago.",
  parts: {
    crank: { name: "Manivela y biela", note: "La manivela gira en lo alto del armazón. La biela la une con el extremo superior del vástago del pistón." },
    bar: { name: "Barra deslizante", note: "Un extremo se desliza por la ranura y el otro está articulado al extremo superior del vástago del pistón. La barra de radio sujeta su parte media." },
    radius: { name: "Barra de radio", note: "Gira en torno a un pasador fijo en el armazón. Su longitud es la misma que la mitad de la barra deslizante." },
    slide: { name: "Bloque deslizante", note: "Lleva el extremo de la barra deslizante a lo largo de la ranura recta de la izquierda." },
    piston: { name: "Vástago del pistón", note: "Baja hacia el cilindro. Fíjate en el pasador rojo de su extremo superior: la línea oscura es su camino." }
  },
  controls: { k: { label: "Longitud de la barra de radio", presets: { 96: "Más corta", 100: "Como en el dibujo", 104: "Más larga" } } },
  readouts: { off: "Desvío", y: "Pistón" },
  closed: "Cilindro",
  how: [
    "El bloque deslizante mantiene un extremo de la barra amarilla sobre una línea recta transversal. La barra de radio está articulada a la parte media de la barra amarilla. Mide exactamente la mitad que la barra amarilla y su pasador fijo está sobre la línea de la ranura.",
    "Así, el pasador fijo, el extremo deslizante y el extremo del pistón están a la misma distancia del pasador de la parte media. Los tres están sobre un círculo alrededor de él. La ranura pasa por el pasador fijo, así que el extremo del pistón tiene que mantenerse sobre la línea vertical que pasa por ese pasador. No es casi recta, sino de verdad recta.",
    "Mira la lectura Desvío. Como en el dibujo, se mantiene en cero. Prueba Más corta o Más larga. Ahora el pasador rojo se desplaza hacia un lado del pasador fijo, sobre una línea que ya no es del todo recta. El vástago del pistón tiene que inclinarse para seguirla. Elige Cerrado para ver el cilindro tal como se ve por fuera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El armazón está dibujado plano y transparente, y la manivela, el cilindro y todos los tamaños son inventados para ajustarse al dibujo. El pasador fijo queda un poco por encima del punto más alto de la carrera, para que las piezas nunca se amontonen sobre él. Las otras longitudes de la barra de radio se añadieron para comparar.",
  text: "Movimiento paralelo para máquinas de acción directa. En este, el extremo de la barra, B, C, está conectado con el vástago del pistón, y el extremo, B, se desliza en una ranura fija, D. La barra de radio, F, A, está conectada en F con un pivote fijo, y en A, a medio camino entre los extremos de B, C."
});
