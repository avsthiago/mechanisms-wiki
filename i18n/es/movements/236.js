M507.tr(236, {
  title: "Palanca con dos uñas, casi continuo",
  lede: "Una palanca larga oscila sobre un pasador. De ella cuelgan dos uñas, pequeños ganchos, una a cada lado del pasador. Mientras un extremo de la palanca baja, el otro sube, así que siempre hay una uña lista para empujar la rueda. La rueda gira casi sin parar.",
  alt: "Una rueda dentada con dientes de sierra grandes. Una palanca larga con un mango en un extremo oscila sobre un pasador arriba y a la derecha de la rueda. De la palanca cuelgan dos ganchos largos, uno a cada lado del pasador, que descansan en la parte superior izquierda de la rueda. Una manivela y una biela arriba hacen oscilar la palanca.",
  parts: {
    crank: { name: "Manivela y biela", note: "Una manivela grande y una biela que hacen oscilar la palanca por su mango. Hacen el papel de una mano o de una máquina." },
    lever: { name: "Brazo oscilante", note: "Una palanca, una barra que oscila sobre un pasador fijo. Cuando un lado baja, el otro sube." },
    pawls: { name: "Dos uñas", note: "Dos ganchos que cuelgan de la palanca, uno a cada lado del pasador. Míralos: uno empuja un diente mientras el otro resbala hacia atrás, y luego se cambian." },
    wheel: { name: "Rueda de trinquete", note: "La rueda que es girada. Cada diente tiene una pendiente larga y una cara corta y empinada. La marca roja muestra cuánto ha girado." }
  },
  controls: { swing: { label: "Recorrido de la palanca", options: { "26": "Pequeño", "36": "Medio", "48": "Grande" } } },
  speed: { label: "Velocidad de la manivela", unit: " rpm" },
  readouts: { turns: "Rueda", lever: "Palanca" },
  how: [
    "Una manivela hace oscilar la palanca larga de un lado a otro sobre su pasador fijo. Una uña cuelga de la palanca en un lado del pasador y la otra uña cuelga en el otro lado. Sus puntas descansan en los dientes de la rueda.",
    "Los dos lados de la palanca se mueven en sentidos opuestos. Cuando una uña avanza, empuja un diente y hace girar la rueda. A la vez, la otra uña resbala hacia atrás sobre los dientes y cae en un hueco. Entonces la palanca da la vuelta y las dos uñas cambian de trabajo. La rueda solo se detiene un instante mientras cambian.",
    "Prueba los tres recorridos de la palanca. Un recorrido pequeño mueve la rueda solo un poco cada vez, y espera más entre empujones. Un recorrido grande la hace avanzar varios dientes casi sin esperar."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown muestra libre el extremo del mango de la palanca, así que se añadieron una manivela y una biela para hacerla oscilar. La placa de atrás, la base, los pasadores, el número de dientes y los tamaños están inventados. Los dientes y las puntas de las uñas tienen una forma algo distinta de la del dibujo para que funcionen.",
  values: { " turns": " vueltas" },
  text: "Se comunica un movimiento circular casi continuo a la rueda de trinquete al hacer vibrar la palanca a, a la que van unidas las dos uñas b y c."
});
