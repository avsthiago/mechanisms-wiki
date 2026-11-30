M507.tr(222, {
  title: "Engranaje excéntrico y piñón con biela",
  lede: "Un engranaje redondo gira en un eje que no está en su centro, así que se bambolea. Un engranaje pequeño, llamado piñón, va en un brazo oscilante y se mantiene engranado con él, sujeto por un eslabón al centro del engranaje. El piñón mueve un segundo engranaje que gira a velocidad cambiante.",
  alt: "Tres engranajes rectos. Un engranaje arriba a la izquierda, un piñón más pequeño a su derecha y, debajo de ellos, un engranaje cuyo eje está junto a su centro. Un brazo une el centro de ese engranaje con el centro del piñón, y un eslabón une el centro del piñón con el centro del engranaje de abajo.",
  parts: {
    drive: { name: "Engranaje motriz", note: "El engranaje motriz. Es redondo, pero su eje pasa junto a su centro, así que su centro da vueltas en un círculo pequeño." },
    pinion: { name: "Piñón", note: "El engranaje pequeño entre los otros dos. Engrana con los dos y pasa el giro al engranaje movido." },
    wheel: { name: "Engranaje movido", note: "El engranaje que es movido. Su eje no se mueve. Fíjate en su marca roja: se apresura y se retrasa." },
    arm: { name: "Brazo oscilante", note: "Cuelga del eje del engranaje movido y lleva el piñón. Mantiene el piñón engranado con el engranaje movido." },
    link: { name: "Eslabón", note: "Una barra que va del eje del piñón a un pasador en el centro del engranaje motriz. Mantiene el piñón engranado con ese engranaje." }
  },
  controls: { off: { label: "Eje fuera del centro", unit: "% del radio", presets: { 0: "Centrado", 20: "Un poco", 40: "Como en el dibujo" } } },
  readouts: { in: "Motriz", out: "Movido" },
  how: [
    "El engranaje motriz es redondo, pero su eje no está en su centro. Al girar, su centro da vueltas en un círculo pequeño y sus dientes se acercan y se alejan. El piñón tiene que seguirlo. Va en un brazo que oscila alrededor del eje del engranaje movido.",
    "Un eslabón une el centro del piñón con un pasador en el centro del engranaje motriz. El eslabón nunca cambia de longitud, así que los dos engranajes siempre quedan a la distancia correcta. Los dientes no pueden entrar demasiado ni separarse. Cuando el lado lejano del engranaje encuentra al piñón, sus dientes van rápido y el engranaje movido se apresura. En el lado cercano se retrasa.",
    "Mueve el control de eje fuera del centro. Con Centrado, el engranaje movido gira a velocidad constante. Prueba Un poco, luego Como en el dibujo, y mira cómo oscila más la lectura de Movido."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La placa, los ejes, los tamaños y el número de dientes están inventados. El control deslizante se añadió. Mueve el lugar del eje en el engranaje para mostrar lo que hace el desplazamiento.",
  values: {},
  text: "Si en lugar de la rueda excéntrica descrita en la figura anterior se sustituye por un engranaje recto ordinario que se mueve sobre un centro de movimiento excéntrico, un simple eslabón que conecte el centro de la rueda con el del piñón con el que engrana mantendrá el paso correcto de los dientes de una manera más sencilla que la ranura."
});
