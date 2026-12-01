M507.tr(224, {
  title: "Polea expansible",
  lede: "Una polea para correa que se puede hacer más grande o más pequeña sin sacarla de su eje. Su borde está cortado en seis piezas sobre brazos deslizantes. Al girar un engranaje pequeño, las seis piezas salen a la vez, o entran.",
  alt: "El borde de una polea cortado en seis piezas curvas, cada una en un brazo recto que se desliza en una guía. En el centro, un engranaje con seis ranuras curvas sujeta un perno de cada brazo. Un engranaje pequeño arriba engrana con él.",
  parts: {
    frame: { name: "Cuerpo de la polea", note: "Está fijo al eje y gira con él. Sus seis radios llevan las guías por las que se deslizan los brazos y el pasador del engranaje pequeño." },
    wheel: { name: "Engranaje con ranuras", note: "Un engranaje que gira suelto en el eje. Sus seis ranuras curvas sujetan los pernos de los brazos." },
    pinion: { name: "Engranaje pequeño", note: "Gíralo con una llave en su extremo cuadrado. Fíjate en cómo hace girar el engranaje con ranuras." },
    rim: { name: "Piezas del borde", note: "Seis piezas curvas que juntas forman el borde por donde corre la correa. Salen y entran con los brazos." },
    arms: { name: "Brazos", note: "Cada brazo se desliza recto hacia dentro y hacia fuera en su guía. Un perno oscuro en su extremo interior está en una de las ranuras." }
  },
  controls: { turn: { label: "Giro del engranaje pequeño", presets: { 0: "Más pequeña", 135: "Intermedia", 270: "Más grande" } } },
  readouts: { pin: "Engranaje pequeño", size: "Tamaño" },
  how: [
    "Gira el engranaje pequeño y hace girar el engranaje grande con ranuras en sentido contrario. Los brazos no pueden girar con el engranaje, porque cada uno está sujeto en una guía recta. Solo pueden deslizarse hacia dentro y hacia fuera.",
    "Cada ranura se curva hacia fuera al dar la vuelta. Cuando el engranaje gira, la ranura se desliza junto al perno y lo empuja más hacia fuera, o lo deja entrar. Las seis ranuras son iguales, así que los seis brazos se mueven a la vez y el borde sigue siendo redondo.",
    "Una polea más grande mueve la correa más rápido con la misma velocidad de giro. Prueba Más pequeña, luego Más grande, y mira cómo se abren los huecos del borde."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El eje, su cojinete, los radios detrás de los brazos, los tamaños y el número de dientes están inventados. Brown no dice cómo se gira el engranaje pequeño; aquí tiene un extremo cuadrado para una llave. La polea se muestra girando para que veas que todo va junto.",
  values: {},
  text: "Esto representa una polea expansible. Al girar el piñón d hacia la derecha o hacia la izquierda, se comunica un movimiento similar a la rueda c que, por medio de las ranuras curvas practicadas en ella, empuja los pernos sujetos a los brazos de la polea hacia fuera o hacia dentro, aumentando o disminuyendo así el tamaño de la polea."
});
