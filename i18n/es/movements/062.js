M507.tr(62, {
  title: "Dos velocidades con diferencial variable",
  lede: "Una correa que sale de un tambor puede hacer girar un eje a dos velocidades. Una de ellas llega a través de unos engranajes escondidos dentro de una polea. Una segunda correa hace girar uno de esos engranajes, así que puede hacer esa velocidad más lenta o más rápida.",
  alt: "Un tambor ancho y una polea pequeña en un eje superior. El tambor mueve una correa que baja hasta tres poleas de un eje inferior, y la polea pequeña mueve una segunda correa hasta una cuarta polea. Parte del borde de la tercera polea está cortada para mostrar tres engranajes cónicos en su interior. Una horquilla sujeta la correa.",
  parts: {
    drive: { name: "Tambor y polea pequeña", note: "Un tambor ancho y una polea pequeña en el eje de arriba, movidos por una máquina. El tambor mueve la correa. La polea pequeña mueve la segunda correa." },
    shaft: { name: "Eje y polea del medio", note: "La polea del medio está fija al eje. También lo está un engranaje de dientes inclinados, llamado engranaje cónico, en el extremo de su cubo." },
    carrier: { name: "Polea de la derecha", note: "Gira libre sobre el eje. Dentro de ella, un engranaje cónico pequeño gira sobre un pasador que sale hacia un lado. Fíjate en cómo rueda el engranaje pequeño entre los dos grandes." },
    third: { name: "Tercer engranaje y polea del extremo", note: "Un segundo engranaje cónico grande que gira libre sobre el eje, enfrente del primero. Está fijo a la polea del extremo, así que la segunda correa lo hace girar." },
    belt: { name: "Correas, horquilla y polea loca", note: "La horquilla desliza la correa de una polea a otra. La polea loca no está fija al eje. La segunda correa puede ir abierta o cruzada." }
  },
  controls: {
    band: { label: "Correa en", options: { loose: "Loca", mid: "Medio", right: "Derecha" } },
    rb: { label: "Correa de la derecha", options: { open: "Abierta", cross: "Cruzada" } }
  },
  closed: "Polea",
  readouts: { d: "Tambor", s: "Eje", t: "Tercer engranaje" },
  how: [
    "La correa va desde el tambor hasta una de las tres poleas. La horquilla la desliza de una a otra mientras el tambor sigue girando. En la polea del medio, el eje gira a la misma velocidad que el tambor, porque esa polea está fija a él.",
    "La polea de la derecha lleva un engranaje cónico pequeño en un pasador, entre dos engranajes cónicos grandes. Un engranaje grande está fijo al eje. El otro, el tercer engranaje, está fijo a la polea del extremo, que una segunda correa hace girar desde el eje de arriba. Si el tercer engranaje estuviera quieto, el eje giraría al doble de velocidad que la polea de la derecha.",
    "Con la correa abierta, el tercer engranaje gira en el mismo sentido que el tambor, y su velocidad se resta de esa velocidad doble. Con la correa cruzada, gira en sentido contrario, y su velocidad se suma. Pon la correa en Derecha, luego prueba Abierta y Cruzada, y compara la velocidad del eje. Elige Cerrada para ver la polea como se ve por fuera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo y de la descripción de Brown. Sus líneas de puntos muestran los engranajes escondidos dentro de las poleas. Aquí, parte del borde de la polea de la derecha está cortada, debajo de la correa, para que puedas verlos. Los tamaños, el número de dientes, el armazón y la horquilla son inventados. Brown dibuja la correa en la polea loca y la segunda correa abierta.",
  text: "Para transmitir dos velocidades, una de las cuales es un movimiento diferente y variable. Este es muy parecido al anterior, salvo que el tercer engranaje cónico está unido a una cuarta polea, a la derecha de las otras tres, y es movido por una correa desde una polea pequeña del eje de arriba. Cuando la correa de la izquierda está en la polea que lleva el engranaje cónico del medio, y la polea de la derecha gira en el mismo sentido, la cantidad de rotación del tercer engranaje cónico debe restarse de la velocidad doble que tendría el eje si este engranaje estuviera en reposo. Si, por el contrario, la correa de la derecha se cruza de modo que haga girar la polea en sentido opuesto, esa cantidad debe sumarse."
});
