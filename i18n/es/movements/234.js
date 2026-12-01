M507.tr(234, {
  title: "Escape de rueda de corona",
  lede: "Una rueda de corona con dientes de sierra es arrastrada por un peso. Dos pequeñas paletas en una varilla oscilante le dejan avanzar solo un diente cada vez. Es la clase de escape de reloj más antigua.",
  alt: "Una rueda está tendida sobre un eje vertical, con dientes de sierra que se alzan alrededor de su borde como una corona. Una varilla horizontal la cruza justo encima, con dos paletas planas que cuelgan hacia los dientes en lados opuestos de la rueda. Una barra con un peso en cada extremo cruza un extremo de la varilla y la hace oscilar de un lado a otro.",
  parts: {
    wheel: { name: "Rueda de corona", note: "Sus dientes se alzan alrededor del borde como las puntas de una corona. Un peso, que no se muestra, intenta hacerla girar siempre. Fíjate en el diente rojo mientras da la vuelta paso a paso." },
    verge: { name: "Varilla y paletas", note: "La varilla se llama espiga. Sus dos paletas forman un ángulo entre sí y atrapan los dientes en lados opuestos de la rueda." },
    bar: { name: "Barra oscilante", note: "Una barra con un peso cerca de cada extremo, fija atravesada en la varilla. Hace que la varilla oscile despacio y con regularidad, como el volante de un reloj de pulsera." }
  },
  controls: { r: { label: "Pesos de la barra, distancia a la varilla", presets: { 30: "Cerca", 60: "Medio", 90: "Lejos" } } },
  readouts: { beat: "Pulsos", swing: "Oscilación" },
  how: [
    "El peso hace girar la rueda de corona. Un diente de un lado de la rueda presiona una paleta y la empuja. Eso gira la varilla, así que la paleta del otro lado baja a los dientes de ese lado.",
    "La primera paleta oscila lo bastante para que su diente se escape por el extremo. La rueda da un salto hacia delante, pero un diente del otro lado cae enseguida sobre la segunda paleta. Los dientes de lados opuestos van en sentidos opuestos, así que este diente empuja la varilla de vuelta hacia el otro lado. La rueda incluso retrocede un poco mientras la varilla frena. Cada empuje y escape es un pulso, y la rueda avanza un diente por cada dos pulsos.",
    "La barra con pesos decide a qué velocidad puede oscilar la varilla. Los pesos lejos la hacen lenta para arrancar y parar, así que los pulsos llegan más despacio y la rueda gira más lentamente. Prueba Cerca, luego Lejos, y cuenta los pulsos."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown muestra solo la rueda y la varilla con sus paletas. La barra oscilante con sus pesos, las columnas, la base y los tamaños están inventados, y el peso que hace girar la rueda no está. El roce que mantiene estable la oscilación es una simple suposición.",
  values: { " a min": " por min" },
  text: "Representa un escape de rueda de corona. Al oscilar el eje S, la rueda de corona tiene un movimiento rotatorio intermitente."
});
