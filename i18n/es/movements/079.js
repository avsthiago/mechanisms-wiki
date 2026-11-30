M507.tr(79, {
  title: "Dos uñas en brazos oscilantes",
  lede: "Una varilla se desliza de un lado a otro, y una rueda dentada gira en un solo sentido sin detenerse mucho. Dos brazos se reparten el trabajo. Uno empuja la rueda mientras el otro vuelve a agarrarse de nuevo.",
  alt: "Una rueda grande con un anillo de dientes inclinados en su cara delantera. Dos brazos oscilan sobre el eje de la rueda, uno arriba y otro abajo. Cada brazo lleva un dedito que descansa en los dientes. Dos bielas unen los extremos de los brazos con una varilla deslizante a la derecha.",
  parts: {
    rod: { name: "Varilla deslizante", note: "Se desliza a izquierda y derecha entre dos rodillos. Su extremo está unido a las dos bielas." },
    wheel: { name: "Rueda de trinquete", note: "Sus dientes sobresalen de su cara delantera, cada uno una pendiente con la parte de atrás empinada. Fíjate en la franja roja: solo gira en un sentido." },
    pawl: { name: "Uñas", note: "Una uña es un dedito que descansa en los dientes. Empuja contra una cara empinada en un sentido y resbala por las pendientes en el otro. Se pone roja mientras empuja." },
    arms: { name: "Brazos oscilantes", note: "Dos brazos que oscilan sueltos sobre el eje de la rueda. Cada uno lleva una uña cerca de su extremo." },
    links: { name: "Bielas", note: "Unen la varilla con los extremos de los brazos. Cuando la varilla va a la derecha, juntan los brazos. Cuando va a la izquierda, los separan." }
  },
  controls: { stroke: { label: "Recorrido de la varilla", presets: { "12": "Mínimo", "36": "Corto", "80": "Largo" } } },
  speed: { label: "Velocidad de la varilla", unit: " por min" },
  readouts: { in: "Varilla", out: "Rueda" },
  how: [
    "La varilla se desliza hacia la derecha. Las dos bielas tiran de los extremos de los brazos. El brazo de arriba baja y el de abajo sube. La uña de arriba engancha la cara empinada de un diente y empuja la rueda. La uña de abajo resbala hacia atrás por las pendientes y salta sobre ellas.",
    "Luego la varilla se desliza a la izquierda. Ahora los brazos se separan. La uña de abajo engancha un diente y empuja, y la de arriba resbala hacia atrás. Así, cada uña empuja en un recorrido y descansa en el otro. La rueda gira siempre en el mismo sentido, con solo una pausa corta cuando la varilla da la vuelta.",
    "Fíjate en qué uña se pone roja. Prueba Mínimo. Los brazos oscilan menos de un diente, así que las uñas nunca llegan a un diente nuevo y la rueda se queda quieta. Luego prueba Corto y Largo, y cuenta los dientes que pasan en cada recorrido."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Los rodillos que guían la varilla, la placa vertical, el soporte, la forma de las uñas y el número de dientes son inventados. Una rueda de verdad seguiría girando un poco entre empujones. Aquí se detiene de golpe.",
  values: { " turns": " vueltas" },
  text: "El movimiento rectilíneo alternativo de la varilla, B, produce un movimiento rotatorio casi continuo de la rueda de cara de trinquete, A, por medio de las uñas unidas a los extremos de los brazos radiales vibrantes, C, C."
});
