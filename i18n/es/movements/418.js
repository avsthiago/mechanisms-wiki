M507.tr(418, {
  title: "Movimiento de válvula de Buchanan y Righter",
  lede: "Una válvula de vapor se desliza de un lado a otro sobre un asiento plano. El vapor la empuja con fuerza hacia abajo, así que roza y se desgasta. Aquí una varilla y un rodillo que corren por arcos colgantes sostienen la válvula, de modo que solo toca el asiento.",
  alt: "Dentro de una caja de vapor cortada, una válvula de corredera está sobre su asiento. Una varilla sube de la válvula hasta una clavija en una ranura vertical cerca de arriba. A media altura, un rodillo de la varilla corre por ranuras curvas de dos placas colgadas de un tornillo de la tapa de la caja.",
  parts: {
    valve: { name: "Válvula", note: "Se desliza a izquierda y derecha sobre el asiento plano para abrir y cerrar las lumbreras del vapor. El vapor de encima la empuja hacia abajo." },
    stem: { name: "Vástago de la válvula", note: "Mueve la válvula de un lado a otro. En una máquina lo acciona una leva del eje de la máquina, que no se muestra." },
    rod: { name: "Varilla y rodillo", note: "Articulada a la válvula por abajo. Su clavija superior se desliza en una ranura vertical. Fíjate en cómo los rodillos rojos corren por las ranuras curvas." },
    arcs: { name: "Arcos colgantes", note: "Dos placas con ranuras curvas, colgadas de un tornillo de la tapa. Al girar el tornillo suben o bajan." }
  },
  controls: { h: { label: "Altura de los arcos", presets: { "-5": "Demasiado bajos", "0": "Justo tocando", "8": "Demasiado altos" } } },
  closed: "Caja de vapor",
  readouts: { x: "Válvula", gap: "Hueco bajo la válvula", seat: "Presiona el asiento" },
  values: { "Hard": "Con fuerza", "Not at all": "Nada", "Lightly": "Suavemente" },
  how: [
    "Mira cómo la válvula se desliza a izquierda y derecha. La varilla se inclina hacia un lado y luego hacia el otro. Su clavija superior sube y baja en la ranura vertical, y los rodillos rojos corren por las ranuras curvas de las placas colgantes.",
    "El vapor llena la caja y empuja la válvula contra su asiento. Sin ayuda, ese empuje hace que la válvula roce con fuerza. Aquí la válvula cuelga de la varilla, y la varilla cuelga de los rodillos apoyados en las ranuras curvas. La curva es exactamente el camino que siguen los rodillos, así que la válvula se mantiene a la misma altura en todo el recorrido.",
    "El tornillo fija a qué altura cuelgan los arcos. Si están demasiado bajos, los rodillos quedan sueltos, así que el vapor presiona la válvula con fuerza. Si están demasiado altos, la válvula se levanta del asiento y el vapor se cuela por debajo. Prueba los tres y mira los rodillos y el hueco. Elige Cerrado para ver la caja de vapor tal como se ve por fuera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown no dice qué mueve la válvula; aquí lo hace un vástago que atraviesa el lado de la caja. La caja está cortada para mostrar el interior. La forma de colgar los arcos del tornillo, la guía de la clavija superior y todos los tamaños son inventados.",
  text: "Movimiento de válvula de corredera patentado por Buchanan y Righter. La válvula, A, está unida al extremo inferior de la varilla, B, y puede deslizarse horizontalmente sobre el asiento de la válvula. El extremo superior de la varilla, B, está unido a una clavija que se desliza en ranuras verticales, y un rodillo, C, unido a dicha varilla, se desliza en dos arcos suspendidos y ajustables en vertical, D. Esta disposición pretende evitar que la válvula sea presionada con demasiada fuerza contra su asiento por la presión del vapor, y librarla del rozamiento."
});
