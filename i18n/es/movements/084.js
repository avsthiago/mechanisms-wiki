M507.tr(84, {
  title: "Leva y bastidor de doble cremallera",
  lede: "Una leva que gira puede empujar un bastidor a la izquierda, empujarlo a la derecha o dejarlo quieto. Lo que ocurre depende solo de lo alto que cuelgue el bastidor. Una máquina lo usaba para abrir o cerrar su válvula de vapor poco a poco.",
  alt: "Un bastidor largo con los extremos redondeados tiene dientes de sierra a lo largo de sus bordes interiores de arriba y de abajo. Cuelga de una varilla por una lazada cuyos pasadores están en una ranura del bastidor. Una rueda con cuatro brazos gira en medio del bastidor, y una clavija de cada brazo puede alcanzar una hilera de dientes. Unas varillas en los extremos del bastidor se deslizan por ranuras de dos postes.",
  parts: {
    cam: { name: "Leva", note: "Una rueda con una clavija corta en cada uno de sus cuatro brazos. Gira todo el tiempo. Fíjate en la clavija roja para contar las vueltas." },
    frame: { name: "Bastidor de cremallera", note: "Un bastidor con una hilera de dientes de sierra en su borde de arriba y otra en el de abajo. Sus varillas de los extremos se deslizan por las ranuras de los dos postes." },
    rod: { name: "Varilla colgante", note: "Sostiene el bastidor con una lazada de dos pasadores. Los pasadores están en una ranura larga, así que el bastidor puede deslizarse de lado, pero tiene que subir y bajar con la varilla." }
  },
  controls: { rod: { label: "Varilla", options: { up: "Levantada", mid: "En medio", down: "Bajada" } } },
  readouts: { turns: "Leva", pos: "Bastidor" },
  how: [
    "La leva gira en el espacio entre las dos hileras de dientes. Cuando el bastidor cuelga en el medio, las clavijas no tocan ninguna hilera. La leva gira y el bastidor se queda quieto.",
    "Levanta la varilla y la hilera de dientes de abajo sube hasta el camino de las clavijas. Las clavijas pasan por el punto más bajo del círculo moviéndose a la derecha, así que cada una empuja el bastidor un diente a la derecha. Baja la varilla y la hilera de arriba se encuentra con las clavijas. En el punto más alto del círculo se mueven a la izquierda, así que el bastidor va a la izquierda. Cuando a una hilera se le acaban los dientes, las clavijas no la tocan y el bastidor se detiene al final de su ranura.",
    "El modelo se abre con la varilla levantada. Cuenta: cuatro clavijas mueven el bastidor cuatro dientes por cada vuelta de la leva. Luego prueba En medio, y después Bajada. En una máquina, un regulador de velocidad subía o bajaba la varilla, y el bastidor abría o cerraba la válvula de vapor."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown muestra la leva como una rueda con radios, así que aquí cada brazo lleva una clavija que alcanza los dientes. Los postes, la base, la viga de arriba que guía la varilla, el soporte del eje y todos los tamaños y números de dientes son inventados. Las hileras de dientes son cortas para que se acaben justo cuando el bastidor llega a los extremos de su ranura.",
  values: { " turns": " vueltas", " teeth": " dientes" },
  text: "El bastidor de doble cremallera, B, está suspendido de la varilla, A. Se da un movimiento rotatorio continuo a la leva, D. Cuando el eje de la leva está a medio camino entre las dos cremalleras, la leva no actúa sobre ninguna de ellas; pero al subir o bajar la varilla, A, la cremallera inferior o la superior es puesta al alcance de la leva, y el bastidor de cremalleras se mueve a la izquierda o a la derecha. Este movimiento se ha usado en relación con el regulador de una máquina, estando la varilla, A, conectada al regulador, y el bastidor de cremalleras a la válvula de estrangulación o de regulación."
});
