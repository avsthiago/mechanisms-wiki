M507.tr(246, {
  title: "Pantógrafo",
  lede: "Cuatro barras articuladas te permiten copiar un dibujo a otro tamaño. Sigues el contorno con una punta y un lápiz dibuja la misma figura, más grande. Los dibujantes lo usan para ampliar o reducir planos.",
  alt: "Cuatro barras articuladas forman un rombo. Una barra larga está sujeta a un punto fijo abajo a la izquierda y la otra lleva un lápiz en su extremo superior izquierdo. Una punta trazadora está en la esquina izquierda del rombo. Una estrella pequeña se recorre con la punta y el lápiz dibuja una estrella más grande.",
  parts: {
    bars: { name: "Cuatro barras", note: "Cuatro barras unidas por pasadores forman un rombo que puede cambiar de forma. Los lados opuestos siempre quedan paralelos." },
    fixed: { name: "Punto fijo", note: "Un poste atornillado al tablero. Todo el armazón gira alrededor de él y él nunca se mueve." },
    slide: { name: "Correderas", note: "Una corredera sostiene el punto fijo y otra sostiene el lápiz. Cada una se puede mover a lo largo de su barra para cambiar el tamaño de la copia." },
    tracer: { name: "Punta trazadora", note: "Guías esta punta por el contorno que quieres copiar. La línea oscura muestra por dónde ha pasado." },
    pencil: { name: "Lápiz", note: "Fíjate en la línea roja. Dibuja la misma figura que la punta trazadora, pero más grande." }
  },
  controls: { k: { label: "Tamaño de la copia", options: { "1.5": "1,5 veces", "2": "2 veces", "3": "3 veces" } } },
  readouts: { k: "Tamaño de la copia", t: "Recorrido de la punta", p: "Recorrido del lápiz" },
  how: [
    "Recorre la estrella pequeña con la punta trazadora. El lápiz dibuja la misma estrella, más grande, en su propio sitio. La línea oscura es por donde ha pasado la punta y la línea roja es el trabajo del lápiz.",
    "Las cuatro barras forman siempre un rombo con los lados opuestos paralelos. Eso mantiene el punto fijo, la punta trazadora y el lápiz en una misma línea recta. El lápiz está siempre al doble de distancia del punto fijo que la punta trazadora, así que cada línea que dibuja es el doble de larga.",
    "Desliza el punto fijo y el lápiz a lo largo de sus barras para cambiar esto. Prueba 1,5 veces, luego 3 veces, y compara el tamaño de la estrella roja con la oscura."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El tablero, el papel, la estrella y el grosor de las barras son inventados. Las barras están dibujadas justo lo bastante largas para cada ajuste, y están en dos capas para que las articulaciones puedan girar. Las correderas se mueven solas cuando eliges un tamaño nuevo.",
  values: { " times": " veces" },
  text: "Representa un pantógrafo para copiar, ampliar y reducir planos, etc. Un brazo está unido al punto fijo, C, y gira sobre él. B es una punta trazadora de marfil y A el lápiz. Dispuesto como se muestra, si seguimos con la punta, B, las líneas de un plano, el lápiz lo reproducirá al doble de tamaño. Al cambiar de sitio la corredera unida al punto fijo, C, y la que lleva el lápiz a lo largo de sus brazos respectivos, se variará la proporción en que se traza el plano."
});
