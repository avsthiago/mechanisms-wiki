M507.tr(133, {
  title: "Prensa de sector",
  lede: "Un engranaje pequeño gira. Sus dientes mueven una rueda dentada más grande, llamada sector, que se balancea sobre su eje. Una biela larga une el sector a un bloque plano de arriba, llamado plato, y lo empuja hacia arriba y hacia abajo. Una prensa así aprieta con una fuerza enorme.",
  alt: "Dos postes altos están bajo una tapa, con un bloque plano colgando entre ellos. Al pie del armazón una rueda dentada con forma de abanico gira sobre un eje. Un engranaje pequeño engrana con sus dientes, y una biela larga une el abanico con el bloque.",
  parts: {
    crank: { name: "Piñón", note: "Un engranaje pequeño. Sus dientes empujan los dientes del sector." },
    sector: { name: "Sector dentado", note: "Una rueda grande con dientes solo en una parte de su borde. Se balancea de un lado a otro y lleva el extremo de abajo de la biela." },
    rod: { name: "Biela", note: "Una barra larga. Su pie está unido con un pasador al sector y su parte de arriba al plato, así que empuja el plato hacia arriba y tira de él hacia abajo." },
    platen: { name: "Plato", note: "El bloque plano que hace la presión. Se desliza recto hacia arriba y hacia abajo entre los postes. Fíjate en él." }
  },
  controls: { pin: { label: "Piñón", options: { small: "Pequeño", mid: "Mediano", large: "Grande" } } },
  readouts: { c: "Piñón", p: "Plato" },
  how: [
    "El engranaje pequeño, llamado piñón, oscila de un lado a otro, y sus dientes empujan los dientes del sector. El sector se balancea sobre su eje. La biela está unida con un pasador cerca del borde del sector, así que sube y baja mientras el sector se balancea.",
    "La biela levanta el plato cuando el sector se balancea hacia un lado y lo baja cuando vuelve. El sector es mucho más grande que el piñón, así que el piñón da muchas vueltas por cada balanceo del sector. Un giro largo y fácil del piñón da un empuje corto y fuerte.",
    "Prueba Pequeño, luego Mediano, luego Grande. El sector se balancea lo mismo cada vez. Fíjate en cuánto tiene que girar el piñón."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El armazón, la placa de atrás y la base, los tamaños y el número de dientes son inventados. Brown no dibuja ninguna pieza de trabajo bajo el plato, así que no se muestra ninguna. Brown muestra una manivela de mano en el eje del piñón; aquí se quitó. El piñón oscila de un lado a otro para que el sector pueda balancearse. La elección del tamaño del piñón se añadió para mostrar qué cambia.",
  text: "Un movimiento sencillo de prensa se da mediante la manivela de mano del eje del piñón; el piñón comunica el movimiento al sector dentado, que actúa sobre el plato por medio de la biela que lo conecta con él."
});
