M507.tr(211, {
  title: "Piñón intermitente con curva de bloqueo",
  lede: "Un engranaje grande gira todo el tiempo, pero el pequeño que está a su lado, llamado piñón, gira solo de vez en cuando. Cada vez que el grande da una vuelta, el pequeño da exactamente una vuelta y se detiene. Mientras espera, queda bloqueado y no se puede mover.",
  alt: "Un engranaje grande con dientes solo en una parte del borde y el resto del borde liso. A su izquierda, un engranaje pequeño con un brazo curvo en la parte delantera y una placa verde detrás, con el borde hueco para ajustarse al borde liso. Un pequeño pasador está en la cara del engranaje grande, justo antes de los dientes.",
  parts: {
    wheel: { name: "Engranaje grande", note: "Gira sin parar. Tiene dientes en cerca de un tercio del borde y un borde liso en el resto. Fíjate en el pasador rojo de su cara." },
    pinion: { name: "Engranaje pequeño", note: "Tiene dientes en todo el borde. Da una vuelta cada vez que pasan los dientes del grande y luego espera." },
    guide: { name: "Pieza guía", note: "Un brazo en la parte delantera del engranaje pequeño. El pasador del grande lo golpea y hace que el pequeño empiece a girar, para que los primeros dientes encajen bien." },
    lock: { name: "Placa de bloqueo", note: "Una placa detrás del engranaje pequeño. Su borde es hueco, con la misma curva que el borde liso del grande, y por eso mantiene quieto al pequeño mientras el borde se desliza." }
  },
  readouts: { out: "Engranaje pequeño", n: "Vueltas" },
  how: [
    "El engranaje grande gira sin parar. Durante casi todo el tiempo el pequeño está quieto. Entonces el pasador rojo del grande golpea el brazo curvo del pequeño. El pequeño empieza a moverse, los dientes se encuentran y lo llevan a dar una vuelta entera. Luego se detiene otra vez.",
    "Detrás del engranaje pequeño hay una placa verde. Su borde es hueco, con la misma curva que el borde liso del grande. Mientras pasa el borde liso, este se desliza dentro de ese hueco. La placa no puede girar sin rozar el borde, así que el engranaje pequeño queda bloqueado. Donde el grande tiene dientes, el disco liso que hay detrás está recortado y la placa verde queda libre para girar.",
    "Mira el contador de vueltas. Cada vuelta del engranaje grande suma exactamente una. Baja mucho la velocidad y mira cómo el pasador empieza a mover el pequeño antes de que llegue el primer diente."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La placa y la base que sujetan los ejes, los tamaños, el número de dientes y la forma de la pieza guía están inventados. La pieza de bloqueo y la guía de Brown son difíciles de distinguir, así que aquí la placa de bloqueo está detrás del engranaje pequeño y el borde liso del grande es un disco detrás de los dientes. El movimiento se calculó para que el pasador y los dientes empujen el engranaje pequeño exactamente una vuelta, sin que nada roce. Como en una máquina real, el pequeño arranca y se detiene con un pequeño golpe.",
  values: { " turns": " vueltas", " turn": " vuelta" },
  text: "Un movimiento rotatorio continuo de la rueda grande da un movimiento rotatorio intermitente al eje del piñón. La parte del piñón que se muestra junto a la rueda está cortada con la misma curva que la parte lisa de la circunferencia de la rueda y, por lo tanto, sirve de bloqueo mientras la rueda hace una parte de una revolución, hasta que el pasador de la rueda golpea la pieza guía del piñón, momento en que el eje del piñón comienza otra revolución."
});
