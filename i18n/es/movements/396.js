M507.tr(396, {
  title: "Escape de áncora y palanca de Reed",
  lede: "Un volante de balancín oscila de un lado a otro sobre un resorte en espiral y marca el tiempo. Una palanca mantiene quieta la rueda de escape entre oscilaciones. El balancín recibe un impulso en cada oscilación: en un sentido a través de la palanca, y en el otro directamente de un diente de la rueda.",
  alt: "Un volante de balancín grande a la izquierda. Una rueda más pequeña con dientes puntiagudos e inclinados, a la derecha, se superpone a su borde. Una palanca recta cruza el centro de la rueda dentada. Su extremo izquierdo es una pequeña horquilla junto a un rodillo en el eje del balancín. Su extremo derecho oscila sobre una clavija y lleva una pieza curva con una punta en forma de gancho arriba y abajo de la rueda.",
  parts: {
    wheel: { name: "Rueda de escape", note: "El resorte motor del reloj, que no se ve, intenta siempre hacerla girar en sentido horario. Fíjate en el punto rojo para ver cómo avanza en dos pasos, uno más largo que el otro." },
    anchor: { name: "Palanca y paletas", note: "Una sola pieza que oscila sobre una clavija. Sus dos puntas en forma de gancho, llamadas paletas, sujetan un diente por turnos. La de arriba solo sujeta. La de abajo tiene un extremo inclinado sobre el que un diente puede empujar. El extremo lejano de la palanca es una horquilla con una muesca." },
    balance: { name: "Volante de balancín", note: "Una rueda que oscila en un sentido y luego en el otro. El rodillo de su eje lleva una clavija roja que mueve la horquilla, y un dedo largo con un punto rojo. Fíjate en cómo un diente empuja el dedo en una oscilación y la horquilla empuja la clavija en la siguiente." },
    spring: { name: "Resorte del balancín", note: "Una tira enrollada, fija al armazón por su extremo exterior y al balancín por el interior. Siempre tira del balancín hacia el centro." }
  },
  controls: { spring: { label: "Resorte del balancín", options: { s: "Blando", m: "Medio", h: "Duro" } } },
  readouts: { beat: "Pulsos", swing: "Oscilación" },
  values: { " a min": " por min" },
  how: [
    "La rueda de escape siempre intenta girar, pero una paleta de la palanca se interpone en el camino de un diente y la sujeta. Durante la mayor parte de cada oscilación, el balancín no toca nada.",
    "Cuando el balancín oscila en sentido antihorario, la clavija roja de su rodillo choca con la muesca de la horquilla y vuelca la palanca. La paleta de arriba se desliza fuera de su diente y la rueda queda libre. Un diente junto al rodillo atrapa el dedo y empuja el balancín. Luego la paleta de abajo detiene la rueda.",
    "En la oscilación de vuelta, la clavija vuelca la palanca hacia el otro lado. El extremo de la paleta de abajo es inclinado. Al deslizarse el diente fuera de él, el diente empuja la palanca, y la horquilla empuja la clavija. Así el balancín recibe impulso en las dos oscilaciones, y la rueda se suelta solo una vez por cada impulso. Prueba Blando, luego Duro, y cuenta los pulsos."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El resorte en espiral, la placa trasera, el número de dientes y los tamaños son inventados. El balancín está más cerca de la rueda de escape que en el dibujo, y el dedo de su rodillo es más largo y recto, para que un diente pueda alcanzarlo. Las dos clavijas que detienen la palanca sí están en el dibujo. El resorte motor se ha dejado fuera y se supone que su empuje sobre la rueda es constante. Las piezas chocan y se deslizan entre sí sin rozamiento, y solo el balancín y la rueda se frenan un poco.",
  text: "Escape de áncora y palanca patentado de G. P. Reed para relojes. La palanca está aplicada en combinación con el escape de cronómetro de modo que todo el impulso dado al balancín en una dirección se transmite a través de la palanca, y todo el impulso en la dirección opuesta se transmite directamente a la paleta de impulso del cronómetro, bloqueando y desbloqueando la rueda de escape una sola vez por cada impulso dado por dicha rueda."
});
