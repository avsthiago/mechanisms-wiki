M507.tr(335, {
  title: "Movimiento paralelo de máquina de balancín",
  lede: "El extremo de un balancín que oscila se mueve siguiendo una curva, pero un vástago de pistón debe subir y bajar en línea recta. Este juego de eslabones une ambos. Convierte la curva en una línea casi recta.",
  alt: "El extremo de un balancín que oscila, con dos eslabones cortos colgando de él y una barra que une sus extremos inferiores. Una varilla larga va desde un pasador fijo a la izquierda hasta la esquina trasera. El vástago del pistón cuelga de la esquina delantera hacia un cilindro transparente.",
  parts: {
    beam: { name: "Balancín", note: "Una barra pesada que oscila sobre un pasador cerca de su parte media. Su extremo se mueve siguiendo una curva, no una línea recta." },
    links: { name: "Eslabones paralelos", note: "Dos eslabones cuelgan del balancín y una barra corta une sus extremos inferiores. Con el balancín forman una caja cuyos lados opuestos se mantienen siempre paralelos." },
    radius: { name: "Varilla de radio", note: "Una varilla que gira sobre un pasador fijo. Sujeta la esquina trasera de la caja, de modo que esa esquina no pueda seguir la curva del balancín." },
    rod: { name: "Vástago del pistón", note: "Articulado a la esquina delantera de la caja y unido al pistón. Fíjate en que su trazo rojo se mantiene recto." }
  },
  controls: { swing: { label: "Oscilación del balancín", presets: { 10: "Corta", 20: "Normal", 25: "Larga" } } },
  readouts: { beam: "Balancín", off: "Desvío", worst: "Máximo" },
  closed: "Cilindro",
  how: [
    "Mira el extremo del balancín. Sube y baja siguiendo parte de un círculo y su trazo gris se curva. Ahora mira el vástago rojo del pistón. Su trazo es una línea recta.",
    "Mira el eslabón trasero, el más cercano a la parte media del balancín. Su extremo superior sigue la curva del balancín, que se dobla hacia un lado. Su extremo inferior lo sujeta la varilla de radio, cuya curva se dobla hacia el otro. Un punto a media altura de ese eslabón se mueve casi en línea recta. La caja de eslabones copia el movimiento de ese punto en el vástago del pistón, solo que más grande.",
    "Ningún juego de varillas puede trazar así una línea perfectamente recta. La lectura Desvío muestra cuánto se aparta el vástago hacia un lado, en milímetros. Prueba una oscilación corta, luego una larga, y compara el error máximo. Elige Cerrado para ver el cilindro tal como se ve por fuera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown solo muestra el extremo del balancín y los eslabones. Se añadieron el resto de la mitad del balancín, su pilar, el poste del pasador fijo, el cilindro y el suelo para que se sostenga. Los eslabones están dibujados solo en la cara delantera del balancín; las máquinas reales tenían un par, uno a cada lado. Las longitudes se midieron en el dibujo y luego se movió un poco el eslabón trasero para que la línea salga lo más recta posible. El balancín oscila de forma pareja, como lo harían una manivela y un volante de inercia.",
  text: "Un movimiento paralelo usado comúnmente en las máquinas de balancín estacionarias."
});
