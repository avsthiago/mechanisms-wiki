M507.tr(139, {
  title: "Cremallera interior deslizante",
  lede: "Un engranaje pequeño gira con constancia hacia un lado, y aun así el marco que lo rodea se desliza hacia la derecha y luego otra vez hacia la izquierda. El engranaje corre por la fila de dientes de abajo, rodea el extremo del anillo dentado y vuelve por la fila de arriba. Así un giro constante se convierte en un empujón de ida y vuelta.",
  alt: "Un marco rectangular alto sobre dos ruedas pequeñas, con una varilla que sale por cada lado. Dentro cuelga un anillo ovalado con dientes por todo su borde interior. Un engranaje pequeño está en el medio del anillo y engrana con los dientes de abajo. Su eje va hacia atrás hasta una placa.",
  parts: {
    pinion: { name: "Piñón", note: "El engranaje pequeño, llamado piñón. Gira siempre hacia el mismo lado. Fíjate en la franja roja para contar sus vueltas." },
    ring: { name: "Anillo dentado", note: "Un anillo ovalado con dientes por todo el interior. Puede deslizarse hacia arriba y hacia abajo dentro del marco, pero no hacia los lados." },
    frame: { name: "Marco", note: "La caja que sostiene el anillo. Rueda sobre dos ruedas, y una varilla a cada lado lo mantiene en línea recta. Es la pieza que va y viene." }
  },
  controls: { dir: { label: "El piñón gira", options: { cw: "En el sentido de las agujas del reloj", ccw: "En sentido contrario a las agujas del reloj" } } },
  readouts: { turns: "Piñón", pos: "Marco", slide: "Anillo" },
  how: [
    "El engranaje pequeño, llamado piñón, gira con constancia. El piñón se queda en un sitio. Engrana con los dientes de la parte de abajo del anillo. La parte de abajo de un engranaje que gira en el sentido de las agujas del reloj se mueve hacia la izquierda, así que empuja el anillo y el marco hacia la izquierda.",
    "Al final del anillo el piñón rueda por el extremo curvo. El anillo se desliza hacia arriba dentro del marco, así que el piñón llega a la fila de arriba. La parte de arriba de un engranaje que gira en el sentido de las agujas del reloj se mueve hacia la derecha, así que ahora el marco va a la derecha. El piñón nunca cambia de dirección, pero el marco va y vuelve.",
    "Prueba En el sentido de las agujas del reloj, luego En sentido contrario. Mira hacia dónde se mueve el marco mientras el piñón está en la fila de abajo."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La placa de atrás, la base, los postes, los tamaños y el número de dientes son inventados. Brown también dibuja dos palancas pequeñas y una barra a lo largo de la parte de arriba del marco. Se quitaron, porque aquí solo los dientes guían el anillo hacia arriba y hacia abajo. El marco es más alto que en el dibujo, para que el anillo tenga sitio donde deslizarse. Los dientes de los extremos curvos están repartidos por igual a lo largo del bucle, así que engranan bien pero no son dientes de engranaje exactos.",
  values: { " turns": " vueltas" },
  text: "La cremallera interior, llevada por el marco rectangular, es libre de deslizarse hacia arriba y hacia abajo dentro de él una cierta distancia, de modo que el piñón pueda engranar con cualquiera de los lados de la cremallera. El movimiento circular continuo del piñón produce un movimiento rectilíneo alternativo del marco rectangular."
});
