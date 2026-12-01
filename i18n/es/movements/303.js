M507.tr(303, {
  title: "Escape de péndulo de reposo",
  lede: "Un peso intenta hacer girar la rueda dentada de un reloj. Dos paletas en un armazón que se mece dejan pasar un diente en cada oscilación del péndulo. Entre un paso y otro, la rueda queda perfectamente quieta y nunca es empujada hacia atrás. Por eso se llama escape de reposo, y por eso mide bien el tiempo.",
  alt: "Una rueda con dientes cortos y romos por todo el borde y cuatro radios. Encima de la rueda hay un pasador. Dos brazos rectos se abren hacia abajo desde el pasador, uno a cada lado, como una V invertida. Cada brazo termina en un pequeño bloque curvo vuelto hacia los dientes. Un péndulo cuelga del mismo pasador, por delante de la rueda.",
  parts: {
    wheel: { name: "Rueda de escape", note: "Un peso, que no se ve, intenta hacerla girar en el sentido de las agujas del reloj. Fíjate en el diente rojo. Avanza un paso y luego se queda completamente quieto." },
    anchor: { name: "Armazón de las paletas", note: "Dos brazos que cuelgan del pasador de arriba y se mecen con el péndulo. El bloque curvo en la punta de cada brazo es una paleta. Las dos paletas se turnan para atrapar un diente." },
    pend: { name: "Péndulo", note: "Está fijo al armazón de las paletas y oscila con él. Su largo decide con qué rapidez se mece el armazón." }
  },
  controls: { len: { label: "Largo del péndulo", presets: { "270": "Corto", "310": "Medio", "350": "Largo" } } },
  readouts: { beat: "Pulsos", swing: "Oscilación" },
  how: [
    "El peso intenta hacer girar la rueda en el sentido de las agujas del reloj. La punta de un diente cae sobre la cara curva de una paleta y se queda ahí. La rueda no puede avanzar.",
    "Cada cara de reposo es parte de un círculo dibujado alrededor del pasador de arriba. En la paleta izquierda es la cara de fuera, y en la paleta derecha es la cara de dentro. Así, cuando el armazón se mece, la cara se desliza junto al diente sin empujarlo hacia atrás ni dejarlo avanzar. La rueda queda completamente quieta. Cuando el extremo de la cara se aparta, el diente corre por la pequeña punta inclinada y empuja la paleta a un lado. Ese empujón mantiene el péndulo oscilando. Luego un diente del otro lado cae sobre la otra paleta.",
    "El péndulo marca el ritmo. Un péndulo largo oscila más despacio, así que los pulsos quedan más separados. Prueba Corto, luego Largo, y cuenta los pulsos."
  ],
  note: "Este modelo está reconstruido a partir del dibujo y de la descripción de Brown. La placa de atrás, la base, la lenteja del péndulo y las medidas son inventadas. Los dientes son cuñas con una punta plana estrecha, donde Brown dibujó clavijas cuadradas, y las paletas son más delgadas, para que una paleta tenga sitio para entrar entre dos dientes. Brown dibuja el péndulo dos veces, colgando recto y ladeado. Aquí es un solo péndulo que oscila. Está por delante para poder verse. El peso que hace girar la rueda no está y su fuerza se toma como constante. Los dientes se deslizan sobre las paletas sin roce, y solo el péndulo y la rueda se frenan un poco.",
  values: { " a min": " por min" },
  text: "Un escape de péndulo de reposo. La cara de dentro de la paleta, E, y la cara de fuera de D, son concéntricas con el eje sobre el que vibran las paletas y, por lo tanto, no hay retroceso."
});
