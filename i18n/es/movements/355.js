M507.tr(355, {
  title: "Giroscopio",
  lede: "Un disco pesado gira dentro de un anillo. Un lado del anillo descansa sobre un poste y nada sujeta el otro lado. Mientras el disco gira rápido, el anillo no cae. En cambio, se mueve despacio alrededor del poste.",
  alt: "Un poste vertical sobre un pie redondo. Un anillo horizontal descansa por un pasador acodado sobre lo alto del poste y se extiende hacia un lado. Dentro del anillo, un disco pesado está de canto sobre un eje que cruza el anillo.",
  parts: {
    ring: { name: "Anillo y pasador", note: "Sujeta los dos extremos del eje. Su pasador acodado descansa sobre la punta del poste y puede inclinarse o girar en cualquier dirección." },
    disc: { name: "Disco", note: "Una rueda pesada que gira sobre su eje. Fíjate en la franja roja para ver si está girando. Está dibujado girando mucho más despacio de lo que lo hace de verdad." },
    post: { name: "Poste", note: "Se queda quieto. Solo su punta toca el pasador, así que sostiene el anillo por un lado y en ningún otro sitio." }
  },
  controls: { spin: { label: "Disco", options: { fast: "Rápido", slow: "Lento", stop: "Parado" } } },
  readouts: { d: "Disco", p: "Alrededor del poste", t: "Caída" },
  how: [
    "Mira el anillo. Solo lo sostienen por un lado, donde su pasador descansa sobre el poste. Lo normal sería que el otro lado cayera. Mientras el disco gira rápido, se mantiene horizontal y avanza despacio alrededor del poste.",
    "El peso sigue tirando del anillo hacia abajo. Pero un disco que gira no se inclina hacia donde lo empujan. Gira hacia un lado respecto del empuje. Así, el tirón del peso lleva el anillo alrededor del poste y no hacia abajo. Un disco rápido solo necesita una deriva lenta para sostenerse.",
    "Prueba Lento. El disco tiene menos giro, así que el anillo cabecea, se hunde y tiene que dar la vuelta al poste más rápido. Luego prueba Parado. Ahora nada lo sostiene, y cae y cuelga contra el poste."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El poste está dibujado más alto que el de Brown para que el anillo tenga espacio para colgar, y el bloque bajo el pie se añadió por la misma razón. Los tamaños y las dos velocidades son inventados. Cada vez que eliges una velocidad, el anillo se suelta de nuevo desde la posición horizontal. El movimiento se calcula solo a partir del peso y del giro del disco. El peso del anillo se deja fuera. Un poco de rozamiento en el pasador hace que el cabeceo se apague. Aquí el disco nunca se frena, aunque uno real sí lo haría. El disco está dibujado girando 60 veces más despacio de lo que lo hace de verdad.",
  text: "El giroscopio o rotascopio, un instrumento que ilustra la tendencia de los cuerpos giratorios a conservar su plano de rotación. El eje del disco metálico, C, está ajustado para girar con facilidad en cojinetes del anillo, A. Si se pone el disco en rápido movimiento giratorio sobre su eje, y el gorrón, F, a un lado del anillo, A, se coloca sobre el cojinete en lo alto del pilar, G, el disco y el anillo parecen indiferentes a la gravedad y, en lugar de caer, empiezan a girar alrededor del eje vertical."
});
