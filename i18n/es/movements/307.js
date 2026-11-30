M507.tr(307, {
  title: "Escape de tres patas con topes",
  lede: "Un peso intenta hacer girar una rueda con tres dientes largos. Dos topes pequeños en el péndulo se turnan para atrapar un diente largo y mantener quieta la rueda. Cada vez que un tope la suelta, un diente corto cerca del buje da un pequeño empujón al péndulo.",
  alt: "El extremo de abajo de un péndulo, con forma de frasco y una abertura larga que lo cruza. Delante hay una rueda con tres dientes largos y finos. La punta del diente izquierdo queda bajo un bloque pequeño del péndulo, y un segundo bloque está a la misma altura a la derecha. Cerca del buje hay tres dientes cortos, con un bloque pequeño justo encima y otro justo debajo.",
  parts: {
    wheel: { name: "Rueda de escape", note: "Un peso, que no se ve, intenta hacerla girar en el sentido de las agujas del reloj. Tiene tres dientes largos que atrapan los topes, y tres dientes cortos cerca del buje que son los que empujan. Fíjate en el diente rojo." },
    pallet: { name: "Paletas", note: "Dos bloques pequeños en el péndulo, uno encima del buje y otro debajo. Un diente corto empuja uno de ellos cada vez que se suelta la rueda." },
    stop: { name: "Topes", note: "Dos bloques más altos en el péndulo, uno a cada lado. Se turnan para atrapar la punta de un diente largo y mantener quieta la rueda." },
    pend: { name: "Péndulo", note: "Cuelga de un pasador y lleva los topes y las paletas. El eje de la rueda pasa por su abertura larga. Su largo decide con qué rapidez oscila." }
  },
  controls: { len: { label: "Largo del péndulo", presets: { "350": "Corto", "385": "Medio", "420": "Largo" } } },
  readouts: { beat: "Pulsos", swing: "Oscilación" },
  how: [
    "La rueda intenta girar en el sentido de las agujas del reloj. Un tope del péndulo atrapa la punta de un diente largo, así que la rueda se queda quieta. La cara del tope es parte de un círculo alrededor del pasador del péndulo. Así el tope puede deslizarse sobre la punta sin mover la rueda.",
    "Cuando el péndulo pasa por el medio, el tope se desliza fuera de la punta y la rueda queda libre. Un diente corto cerca del buje choca con una paleta y la empuja hacia donde ya va el péndulo. Ese empujón mantiene el péndulo oscilando. Luego el diente corto se escapa, y el siguiente diente largo cae sobre el otro tope. En la oscilación de vuelta, la otra paleta recibe el empujón.",
    "El péndulo marca el ritmo. Un péndulo largo oscila más despacio, así que los pulsos quedan más separados. Prueba Corto, luego Largo, y cuenta los pulsos."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La parte de arriba del péndulo, la lenteja, la placa de atrás y las medidas son inventadas. El péndulo de aquí es mucho más corto que uno de verdad. Por eso los dos topes están inclinados, donde el dibujo los muestra a nivel, y los dientes largos están doblados hacia delante en la punta para que solo las puntas toquen los topes. En el dibujo los dientes son rectos. El peso que hace girar la rueda no está y su fuerza se toma como constante. Los dientes se deslizan sobre los topes y las paletas sin roce, y solo el péndulo y la rueda se frenan un poco.",
  values: { " a min": " por min" },
  text: "Una modificación de lo anterior con dientes de parada largos, D y E. A y B son las paletas."
});
