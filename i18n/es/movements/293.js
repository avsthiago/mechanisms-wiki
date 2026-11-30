M507.tr(293, {
  title: "Escape dúplex",
  lede: "Aquí una rueda hace dos trabajos. Sus dientes largos y puntiagudos se apoyan en un pequeño rodillo del volante y mantienen la rueda quieta. Sus pequeños pasadores dan un empujón al volante, una vez por cada oscilación de ida y vuelta. Se usaba en relojes de bolsillo.",
  alt: "Una rueda con dientes largos y puntiagudos en su borde y un anillo de pasadores cortos que sobresalen de su cara. Sobre la parte alta de la rueda está el eje de un volante oscilante. Un pequeño rodillo con una muesca está en ese eje, donde la punta de un diente lo toca, y un brazo largo y fino llega desde el eje hasta los pasadores.",
  parts: {
    wheel: { name: "Rueda de escape", note: "El resorte motor del reloj, que no se ve, intenta hacerla girar en el sentido de las agujas del reloj. Los dientes largos la sujetan y los pasadores cortos de su cara empujan. Fíjate en el punto rojo para ver cómo avanza." },
    roller: { name: "Rodillo y paleta", note: "Ambos están fijados en el eje del volante. El pequeño rodillo tiene una muesca que deja pasar un diente. El brazo largo, llamado paleta, es lo que empujan los pasadores." },
    balance: { name: "Volante de balancín", note: "Una rueda que oscila en un sentido y luego en el otro. Lleva consigo el rodillo y la paleta." },
    spring: { name: "Resorte del volante", note: "Una tira enrollada, fija al armazón por su extremo exterior y al volante por el interior. Siempre tira del volante hacia el centro." }
  },
  controls: { spring: { label: "Resorte del volante", options: { s: "Blando", m: "Medio", h: "Duro" } } },
  readouts: { beat: "Pulsos", swing: "Oscilación" },
  how: [
    "La rueda siempre intenta girar. La punta de un diente largo se apoya en el pequeño rodillo, así que la rueda no puede moverse. El rodillo gira de un lado a otro con el volante y el diente solo se desliza sobre él.",
    "El rodillo tiene una muesca. Cuando el volante oscila en sentido contrario a las agujas del reloj, la muesca llega, y el diente se cuela en ella y pasa. La rueda queda libre y salta hacia delante. De inmediato, un pasador de la rueda alcanza la paleta y la empuja. Ese empujón mantiene el volante oscilando. Luego el siguiente diente largo cae sobre el rodillo y la rueda se detiene otra vez.",
    "En la oscilación de vuelta, la muesca se encuentra con el diente yendo en sentido contrario. El diente se hunde un poco y vuelve a ser empujado hacia fuera, así que la rueda no avanza. Eso hace un paso por cada dos pulsos. El resorte del volante marca el ritmo. Prueba Blando y luego Duro, y cuenta los pulsos."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown, que muestra solo la parte de arriba de la rueda. El resto de la rueda, el volante con su resorte enrollado, la placa trasera y los tamaños son inventados. La paleta es recta aquí y curva en el dibujo. La muesca se giró hasta el lugar del rodillo donde tiene que estar para que la rueda funcione. El resorte motor se ha dejado fuera y se supone que su empuje sobre la rueda es constante. El diente se desliza por el rodillo sin rozar, y solo el volante y la rueda se frenan un poco.",
  values: { " a min": " por min" },
  text: "Escape dúplex, para relojes de bolsillo, llamado así por participar de los caracteres de las ruedas rectas y de corona. El eje del volante lleva la paleta, B, que en cada oscilación recibe un impulso de los dientes de corona. En el eje, A, de la rueda del volante hay tallada una muesca en la que caen sucesivamente los dientes del borde de la rueda después de que cada uno de los dientes de corona pasa la paleta de impulso, B."
});
