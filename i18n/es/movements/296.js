M507.tr(296, {
  title: "Escape de áncora",
  lede: "Un reloj de bolsillo mide el tiempo con una pequeña rueda que oscila de un lado a otro sobre un resorte enrollado. Cada oscilación hace volcar una palanca basculante, y la palanca deja que la rueda de escape avance medio diente. Casi todos los relojes de cuerda funcionan así.",
  alt: "Una rueda con dientes puntiagudos e inclinados. Encima, una pieza plana se balancea sobre un pasador, con una punta en gancho que cuelga entre los dientes a cada lado. Un brazo de la pieza se extiende a la izquierda y acaba en una pequeña horquilla. La horquilla encaja alrededor de un pasador de un pequeño disco, que está en el eje de una rueda oscilante mayor con un resorte enrollado.",
  parts: {
    wheel: { name: "Rueda de escape", note: "El resorte motor del reloj, que no se ve, intenta hacerla girar en el sentido de las agujas del reloj. Fíjate en el punto rojo para ver cómo avanza a pasitos." },
    anchor: { name: "Áncora y palanca", note: "Una pieza plana que se balancea sobre un pasador. Sus dos puntas en gancho, llamadas paletas, se turnan para atrapar un diente. Su brazo largo, la palanca, acaba en una horquilla con una muesca." },
    balance: { name: "Volante de balancín", note: "Una rueda que oscila en un sentido y luego en el otro. El pequeño disco de su eje lleva un pasador. Fíjate en cómo el pasador rojo entra en la muesca de la horquilla una vez en cada oscilación." },
    spring: { name: "Resorte del volante", note: "Una tira enrollada, fija al armazón por su extremo exterior y al volante por el interior. Siempre tira del volante hacia el centro." }
  },
  controls: { spring: { label: "Resorte del volante", options: { s: "Blando", m: "Medio", h: "Duro" } } },
  readouts: { beat: "Pulsos", swing: "Oscilación" },
  how: [
    "La rueda de escape siempre intenta girar, pero el áncora no la deja. Una paleta se pone en el camino de un diente y lo sujeta. Durante la mayor parte de cada oscilación, el volante no toca nada.",
    "A mitad de la oscilación, el pasador rojo choca con la muesca de la horquilla y hace volcar la palanca. Eso levanta la paleta y la separa de su diente. El extremo de la paleta es inclinado, así que al deslizarse el diente empuja el áncora aún más en el mismo sentido. Ahora la horquilla da al pasador una pequeña patada, que mantiene el volante oscilando. La otra paleta ya ha caído y atrapa el siguiente diente.",
    "El volante y su resorte marcan el ritmo, como un peso que rebota en un resorte. Un resorte duro tira del volante hacia atrás con más fuerza, así que oscila más deprisa y el reloj hace tic más rápido. Prueba Blando y luego Duro, y cuenta los pulsos."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El volante y su resorte enrollado, los dos pasadores que detienen la palanca, la placa trasera y los tamaños son inventados. Los dientes son rectos aquí y curvos en el dibujo. El resorte motor se ha dejado fuera y se supone que su empuje sobre la rueda es constante. Las piezas chocan y se deslizan entre sí sin rozar, y solo el volante y la rueda se frenan un poco.",
  values: { " a min": " por min" },
  text: "Escape de áncora. El áncora o pieza, B, que lleva las paletas, está unida a la palanca, E, C, en uno de cuyos extremos hay una muesca, E. En un disco fijado en el árbol del volante hay un pequeño pasador que entra en la muesca a la mitad de cada vibración, haciendo que la paleta entre y salga de entre los dientes de la rueda de escape. La rueda da un impulso a cada una de las paletas alternativamente al dejar un diente, y la palanca da impulso a la rueda del volante en sentidos opuestos alternativamente."
});
