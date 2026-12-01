M507.tr(216, {
  title: "Ruedas dentadas parciales interior y exterior",
  lede: "Un anillo grande con dientes por dentro y un engranaje interior con dientes por fuera están unidos y giran sin parar. Se turnan para mover un engranaje pequeño. El pequeño va despacio hacia un lado y luego rápido de vuelta.",
  alt: "Un anillo grande derecho con dientes en el interior de su mitad superior. En el centro hay un engranaje interior con dientes solo en su mitad inferior. Un engranaje pequeño debajo del centro encaja con el engranaje interior y, a su vez, con el anillo. Una manivela hace girar juntos el anillo y el engranaje interior.",
  parts: {
    ring: { name: "Anillo dentado", note: "Un anillo grande con dientes en el interior de solo la mitad de su borde. Está unido al engranaje interior, y la manivela hace girar los dos juntos." },
    wheel: { name: "Engranaje interior", note: "Un engranaje con dientes en solo la mitad de su borde. Está en el centro del anillo y gira con él." },
    pinion: { name: "Piñón", note: "El engranaje pequeño que es movido, primero por el engranaje interior y luego por el anillo. Fíjate en cómo su franja roja cambia de sentido." },
    crank: { name: "Manivela", note: "El mango que hace girar el anillo y el engranaje interior. En una máquina real lo haría un motor." }
  },
  controls: { teeth: { label: "Dientes", options: { half: "Mitad y mitad", equal: "Mismo número" } } },
  readouts: { out: "Piñón", turns: "Desplazamiento" },
  how: [
    "Gira la manivela y el anillo y el engranaje interior giran juntos. El piñón está entre los dos. En cada momento, solo uno de ellos tiene dientes junto al piñón. Cuando los dientes del engranaje interior llegan a él, el piñón gira despacio en sentido contrario al del engranaje interior.",
    "Cuando llegan los dientes del anillo, el piñón gira en el mismo sentido que el anillo, y mucho más rápido. Sus dientes están lejos del centro, así que se mueven deprisa y empujan el piñón con rapidez. El piñón va lento hacia un lado y rápido hacia el otro.",
    "Con Mitad y mitad, como lo dibujó Brown, el anillo pasa más dientes que el engranaje interior. Así el piñón retrocede más de lo que avanzó y va avanzando poco a poco hacia un lado. Prueba Mismo número y mira cómo el valor de Desplazamiento vuelve a cero cada vez."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La manivela, el disco detrás del anillo, la placa, el soporte que sujeta el piñón, los tamaños y el número de dientes están inventados. Los dientes de cada extremo de las dos piezas dentadas están recortados hasta quedar como muñones. Sin eso, el piñón chocaría con ellos al cambiar de sentido. La opción Mismo número se añadió: da al anillo menos dientes y al engranaje interior más, así que el piñón oscila de un lado a otro en lugar de ir avanzando.",
  values: { " turns": " vueltas" },
  text: "Las ruedas dentadas mutiladas, exterior e interior, actúan alternativamente sobre el piñón y dan un movimiento lento hacia delante y rápido hacia atrás."
});
