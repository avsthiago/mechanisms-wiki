M507.tr(306, {
  title: "Escape de tres patas",
  lede: "Un peso intenta hacer girar una rueda con solo tres dientes. La rueda está en una abertura cortada en una placa del péndulo. Dos escalones en el borde de la abertura se turnan para detener un diente, así que la rueda avanza un sexto de vuelta en cada oscilación.",
  alt: "Una placa plana y ancha con una abertura larga cortada en ella, más ancha arriba a la izquierda y abajo a la derecha. Dentro de la abertura hay una rueda pequeña con tres patas dobladas. La punta de una pata toca un pequeño escalón en el borde de arriba de la abertura. La placa está fija entre dos barras verticales de un péndulo que cuelga de un pasador de arriba.",
  parts: {
    wheel: { name: "Rueda de escape", note: "Un peso, que no se ve, intenta hacerla girar en el sentido de las agujas del reloj. Tiene tres patas con puntas afiladas. Fíjate en la pata roja." },
    plate: { name: "Placa con paletas", note: "Una placa atornillada al péndulo. El borde de su abertura tiene un escalón pequeño arriba y otro abajo. Esos escalones son las paletas. Las patas de la rueda descansan en ellas y las empujan." },
    pend: { name: "Péndulo", note: "Dos barras que cuelgan de un pasador y llevan la placa, con una lenteja pesada debajo. Su largo decide con qué rapidez oscila." }
  },
  controls: { len: { label: "Largo del péndulo", presets: { "345": "Corto", "385": "Medio", "425": "Largo" } } },
  readouts: { beat: "Pulsos", swing: "Oscilación" },
  how: [
    "La rueda intenta girar en el sentido de las agujas del reloj. Una pata sube por la izquierda y su punta toca desde abajo el borde curvo de la paleta de arriba. Ahí descansa y la rueda se queda quieta. Ese borde es parte de un círculo alrededor del pasador del péndulo, así que la placa puede deslizarse junto a la punta sin mover la rueda.",
    "Cuando el péndulo oscila hacia la derecha, la esquina de la paleta se desliza fuera de la punta. La pata queda libre y choca con el lado vertical del escalón. Ahora empuja la placa hacia la derecha, hacia donde ya va el péndulo. Ese empujón mantiene el péndulo oscilando. Cuando la punta se cuela bajo la esquina, la siguiente pata cae sobre la paleta de abajo. En la oscilación de vuelta pasa lo mismo abajo, con el empujón hacia la izquierda.",
    "El péndulo marca el ritmo. Un péndulo largo oscila más despacio, así que los pulsos quedan más separados. Prueba Corto, luego Largo, y cuenta los pulsos."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La parte de arriba del péndulo, la lenteja, la placa de atrás y las medidas son inventadas. El péndulo de aquí es mucho más corto que uno de verdad, así que los bordes de reposo de la abertura están claramente curvados y la oscilación es amplia. En el dibujo parecen rectos. El peso que hace girar la rueda no está y su fuerza se toma como constante. Las patas se deslizan sobre las paletas sin roce, y solo el péndulo y la rueda se frenan un poco.",
  values: { " a min": " por min" },
  text: "Escape de péndulo de tres patas. Las paletas están formadas en una abertura de una placa unida al péndulo, y los tres dientes de la rueda de escape actúan alternadamente sobre las paletas de arriba y de abajo. Se muestra un diente en acción sobre la paleta de arriba."
});
