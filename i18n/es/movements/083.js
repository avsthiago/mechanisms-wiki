M507.tr(83, {
  title: "Arcos dentados en un eje oscilante",
  lede: "Una varilla se desliza de un lado a otro y mece un eje. Dos arcos dentados del eje se turnan para empujar una rueda dentada plana. Así la rueda sigue girando en un sentido, con solo pausas cortas.",
  alt: "Una rueda está tumbada, con un anillo de dientes inclinados en su cara de arriba. Encima, un eje va de delante hacia atrás. Un arco dentado cuelga del eje delante de la rueda y otro detrás. Una palanca corta sale hacia arriba del extremo delantero del eje, y una varilla inclinada la une con una guía a la derecha.",
  parts: {
    rod: { name: "Varilla deslizante", note: "Se desliza de un lado a otro por una guía que puede inclinarse sobre un pasador. Mece la palanca del frente del eje." },
    wheel: { name: "Rueda de trinquete", note: "Una rueda plana con dientes inclinados en su cara de arriba, llamada trinquete. Fíjate en la franja roja: solo gira en un sentido." },
    arcs: { name: "Arcos dentados", note: "Dos arcos con dientes inclinados, uno sobre la parte delantera de la rueda y otro sobre la de atrás. Sus dientes se inclinan en sentidos opuestos. El que empuja se pone rojo." },
    shaft: { name: "Eje oscilante", note: "Se mece de un lado a otro y lleva la palanca y un soporte para cada arco. Cada arco puede deslizarse hacia arriba y hacia abajo en su soporte." },
    springs: { name: "Resortes", note: "Presionan cada arco hacia abajo, contra la rueda. Dejan que un arco suba cuando resbala hacia atrás sobre los dientes." }
  },
  controls: { stroke: { label: "Recorrido de la varilla", presets: { "2": "Mínimo", "8": "Corto", "26": "Largo" } } },
  speed: { label: "Velocidad de la varilla", unit: " por min" },
  readouts: { in: "Varilla", out: "Rueda" },
  how: [
    "La varilla se desliza y mece el eje de un lado a otro. Los dos arcos oscilan con él, así que sus dientes más bajos se mueven a izquierda y derecha sobre la rueda. El arco delantero está sobre el borde delantero de la rueda y el de atrás sobre el borde trasero.",
    "Cuando los arcos oscilan a la derecha, los dientes del arco delantero enganchan los de la rueda y empujan el borde delantero a la derecha. Cuando oscilan a la izquierda, el arco de atrás engancha y empuja el borde trasero a la izquierda. Los dos empujes hacen girar la rueda en el mismo sentido. El arco que no empuja sube sobre los dientes inclinados, y sus resortes lo presionan de nuevo hacia abajo.",
    "Fíjate en qué arco se pone rojo, y mira cómo se levanta el otro. Prueba Mínimo. Los arcos oscilan menos que un diente, así que nunca enganchan un diente nuevo y la rueda se detiene. Luego prueba Corto y Largo, y compara cuánto gira la rueda."
  ],
  note: "Este modelo está reconstruido a partir de la descripción y del dibujo de Brown. Brown dibuja solo el arco delantero; el de atrás se añadió como él lo describe. El armazón sobre la rueda, la guía de la varilla, los soportes que dejan subir cada arco, los resortes, el número de dientes y todos los tamaños son inventados. Un arco oscila en círculo mientras los dientes de la rueda están tumbados, así que los dos juegos de dientes no pueden coincidir a la perfección. Los dientes del arco se hicieron un poco más estrechos, un poco más cortos y más separados, para que cada arco caiga del todo entre los dientes antes de empujar. Una rueda de verdad seguiría girando un poco entre empujones. Aquí se detiene de golpe.",
  values: { " turns": " vueltas" },
  text: "Se da un movimiento rotatorio casi continuo a la rueda, D, mediante dos arcos con dientes de trinquete, C, uno actuando a cada lado de la rueda de trinquete, D. Estos arcos (de los cuales solo se muestra uno) están fijos en el mismo eje oscilante, B, y tienen los dientes dispuestos en sentidos opuestos. El eje oscilante se acciona dando un movimiento rectilíneo alternativo a la varilla, A. A los arcos se les deben aplicar resortes, para que cada uno pueda subir y permitir que sus dientes resbalen sobre los de la rueda al moverse en un sentido."
});
