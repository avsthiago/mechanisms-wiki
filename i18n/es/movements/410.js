M507.tr(410, {
  title: "Gramil de bisección",
  lede: "Dos bloques se apoyan en los dos lados de una tabla, uno a cada lado. Una punta afilada entre ellos se mantiene siempre exactamente a medio camino. Desliza el gramil por la tabla y la punta raya una línea por el centro.",
  alt: "Una tabla de madera plana con una barra transversal larga apoyada a través de ella. Un bloque se apoya en cada lado de la tabla y la barra pasa por los dos. Dos brazos cortos y planos van desde los bloques hasta una punta afilada sobre la tabla, entre ellos.",
  parts: {
    bar: { name: "Barra transversal", note: "Una barra cuadrada y larga que cruza la tabla. El bloque de la izquierda está fijo a ella. El de la derecha se desliza por ella." },
    cheek: { name: "Dos bloques", note: "Presionan contra los dos lados de la tabla. El de la derecha tiene un tornillo arriba para fijarlo en su sitio." },
    arms: { name: "Dos brazos cortos", note: "Los dos miden lo mismo. Cada uno gira sobre una clavija de un bloque, y los dos se juntan en la punta de marcar." },
    point: { name: "Punta de marcar", note: "Una punta afilada donde se juntan los brazos. Fíjate en ella. Se mantiene a medio camino entre los bloques y raya la línea roja." }
  },
  controls: { board: { label: "Tabla", options: { wide: "Ancha", narrow: "Estrecha", taper: "Cónica" } } },
  speed: { label: "Velocidad", unit: " ciclos por min" },
  readouts: { w: "Anchura de la tabla", l: "Hueco izquierdo", r: "Hueco derecho" },
  how: [
    "Mira los dos brazos cortos. Miden lo mismo y cada uno gira sobre una clavija de uno de los bloques. Se juntan en la punta afilada.",
    "Dos brazos iguales unidos en un punto forman siempre un triángulo con dos lados iguales. Así, la punta debe estar a medio camino entre las dos clavijas. No importa lo separados que estén los bloques. Si el bloque derecho se aleja, los brazos se abren y la punta se desplaza para seguir en el centro.",
    "Prueba la tabla ancha, luego la estrecha. La punta está a medio camino las dos veces. Después prueba la tabla cónica. El bloque se desliza hacia dentro al estrecharse la tabla, y la línea dibujada va en diagonal."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La tabla es plana y larga, con los extremos rectos en lugar de rotos. Los bloques están recortados donde entran los brazos, y los brazos son barras lisas. Para la tabla cónica se permite que el bloque derecho gire para que su cara quede plana sobre el borde inclinado, como dice Brown. Los tamaños son inventados.",
  text: "Gramil de bisección. De las dos mejillas paralelas de la barra transversal, una es fija y la otra ajustable, sujeta por un tornillo de mariposa. En cada mejilla está centrada una de dos barras cortas de igual longitud, unidas por un pivote, con una punta afilada para marcar. Esta punta está siempre en posición central entre las mejillas, sea cual sea su distancia, de modo que cualquier sólido de lados paralelos al que se ajusten las mejillas puede bisecarse de extremo a extremo tirando del gramil a lo largo de él. Los sólidos de lados no paralelos pueden bisecarse del mismo modo dejando suelta una mejilla, pero manteniéndola en contacto con el sólido."
});
