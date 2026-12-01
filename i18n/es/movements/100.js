M507.tr(100, {
  title: "Manivela de retorno rápido",
  lede: "Una manivela redonda gira a velocidad constante, y su pasador se desliza por una ranura larga de un brazo oscilante. El brazo empuja un ariete hacia abajo despacio y lo sube de nuevo deprisa. Una limadora corta en la carrera lenta y pierde el menor tiempo posible en la vuelta.",
  alt: "Un disco de manivela abajo a la izquierda con un pasador rojo que se desliza por la ranura larga de un brazo. El brazo oscila sobre un pivote a la derecha. Una biela cuelga del extremo corto del brazo y lleva un ariete vertical. El ariete se desliza entre dos carriles, sobre un bloque de metal.",
  parts: {
    crank: { name: "Manivela", note: "Un disco con un brazo corto. Gira a velocidad constante y es la única pieza que recibe el movimiento." },
    pin: { name: "Muñequilla", note: "El pasador rojo en el extremo del brazo de la manivela. Se desliza por la ranura. Mira cómo da la vuelta y fíjate en lo rápido que se mueve el ariete mientras está en cada lado." },
    arm: { name: "Brazo con ranura", note: "Un brazo largo con una ranura. Oscila sobre su pivote, siempre apuntando al pasador. El pasador sube y baja por la ranura mientras tanto." },
    link: { name: "Eslabón", note: "Una barra que une el extremo corto del brazo con el ariete." },
    ram: { name: "Ariete", note: "Se desliza arriba y abajo entre dos carriles. La herramienta de su extremo corta el bloque de abajo en la carrera lenta." }
  },
  controls: { r: { label: "Longitud de la manivela", presets: { "30": "Corta", "55": "Media", "72": "Larga" } } },
  readouts: { x: "Ariete", s: "Carrera", v: "Velocidad" },
  how: [
    "La manivela da vueltas a velocidad constante. Su pasador rojo se desliza por la ranura y arrastra el brazo de un lado a otro. El extremo corto del brazo mueve el ariete arriba y abajo mediante el eslabón.",
    "El pasador pasa la mayor parte de cada vuelta en el lado lejano de la manivela, lejos del pivote. Allí tarda mucho en mover el brazo. Esta es la carrera lenta de corte. Solo una parte corta de cada vuelta se pasa en el lado cercano. Allí el brazo oscila deprisa y el ariete salta hacia atrás. La manivela nunca cambia de velocidad, solo el brazo.",
    "Una manivela más larga hace que el brazo oscile más lejos y que las dos carreras sean más desiguales. Prueba Corta, luego Larga, y fíjate cómo cambia la lectura de la velocidad entre las dos carreras."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown muestra solo la manivela, el brazo con ranura y el principio de una barra. Las medidas, la placa trasera, el eslabón, el ariete, sus carriles y el bloque de metal son inventados. El ariete está dibujado en vertical para que el eslabón lo empuje en línea recta. Una limadora de verdad lo pone tumbado. Las manivelas más corta y más larga se añadieron para comparar.",
  values: { "Returning": "Volviendo", "Cutting": "Cortando" },
  text: "Movimiento de manivela de retorno rápido, aplicable a las limadoras."
});
