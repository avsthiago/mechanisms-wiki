M507.tr(314, {
  title: "Escape de cronómetro de áncora",
  lede: "Un volante de balancín oscila de un lado a otro sobre un resorte enrollado y marca el tiempo. Una palanca que se mece, con dos ganchos, mantiene quieta la rueda de escape entre oscilaciones. Cuando la palanca la suelta, un diente de la rueda empuja el propio volante, no la palanca.",
  alt: "Una rueda con dientes puntiagudos e inclinados. A su derecha, una palanca vertical se mece en un pasador, con una pieza curva fija de través que termina en una punta con gancho arriba y abajo. La parte de arriba de la palanca termina en una pequeña horquilla, justo debajo del eje de un rodillo redondo arriba a la derecha. Un dedo sobresale del rodillo hacia los dientes de la rueda.",
  parts: {
    wheel: { name: "Rueda de escape", note: "El resorte motor del reloj, que no se ve, intenta hacerla girar en el sentido de las agujas del reloj. Mira el punto rojo para ver cómo avanza en un paso largo y uno corto." },
    anchor: { name: "Palanca y paletas", note: "Una sola pieza que se mece en un pasador. Sus dos puntas con gancho, llamadas paletas, se turnan para sujetar un diente. Solo sujetan. La rueda nunca las empuja. La parte de arriba de la palanca es una horquilla con una muesca." },
    balance: { name: "Volante de balancín", note: "Una rueda que oscila hacia un lado y luego hacia el otro. El rodillo de su eje lleva un perno que mueve la horquilla, y un dedo. Fíjate en cómo el dedo rojo recibe el empujón de un diente." },
    spring: { name: "Resorte del volante", note: "Una tira enrollada, fija al armazón en su extremo de fuera y al volante en su extremo de dentro. Siempre tira del volante de vuelta al centro." }
  },
  controls: { spring: { label: "Resorte del volante", options: { s: "Blando", m: "Medio", h: "Rígido" } } },
  readouts: { beat: "Pulsos", swing: "Oscilación" },
  how: [
    "La rueda de escape siempre intenta girar, pero una paleta de la palanca está en el camino de un diente y lo sujeta. Durante casi toda cada oscilación el volante no toca nada.",
    "Cuando el volante oscila en sentido contrario a las agujas del reloj, el perno de su rodillo choca con la muesca de la horquilla y vuelca la palanca. La paleta de arriba se desliza fuera de su diente y la rueda queda libre. Un diente cerca del rodillo atrapa el dedo rojo y lo hace girar. Ese empujón mantiene el volante oscilando. Luego la paleta de abajo detiene la rueda.",
    "En la oscilación de vuelta, el perno vuelca la palanca otra vez. La rueda solo se desliza un trecho corto, de la paleta de abajo a la de arriba, y no da ningún empujón. Así que el volante recibe un empujón cada dos pulsos. Prueba Blando, luego Rígido, y cuenta los pulsos."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El volante y su resorte enrollado, la placa de atrás, el número de dientes y las medidas son inventados. Las dos clavijas que detienen la palanca sí están en el dibujo. El dedo del rodillo es recto aquí y curvo en el dibujo. El resorte motor no está y su empuje sobre la rueda se toma como constante. Las piezas chocan y se deslizan unas sobre otras sin roce, y solo el volante y la rueda se frenan un poco.",
  values: { " a min": " por min" },
  text: "Escape de cronómetro de áncora. En este, las paletas, A, B, y la palanca, se parecen a las del escape de áncora 296: pero estas paletas solo bloquean la rueda de escape, sin dar impulso. El impulso lo dan los dientes de la rueda de escape directamente a una paleta, C, unida al volante."
});
