M507.tr(505, {
  title: "Piñón planetario y engranaje anular",
  lede: "Un engranaje pequeño en un brazo corre entre un engranaje del centro y un anillo con dientes por dentro. Mantén quieto uno de los dos y gira el brazo, y el otro es llevado alrededor más rápido que el brazo.",
  alt: "Un anillo grande con dientes por dentro. En su centro hay un engranaje de cerca de un tercio de su ancho. Un engranaje pequeño está entre los dos y engrana con ambos. Un brazo recto sale del centro, pasa por el pasador del engranaje pequeño y sigue más allá del anillo.",
  parts: {
    arm: { name: "Brazo", note: "Gira alrededor del centro y lleva el engranaje pequeño en un pasador. Su velocidad la fija el control de velocidad." },
    sun: { name: "Engranaje del centro", note: "Un engranaje en el centro con dientes por fuera. La franja oscura muestra que está girando." },
    planet: { name: "Engranaje pequeño", note: "Va en el brazo entre el engranaje del centro y el anillo, tocando los dos. Rueda sobre el que se mantenga quieto." },
    ring: { name: "Anillo", note: "Un engranaje con los dientes por dentro. Fíjate en la marca roja de su borde." }
  },
  controls: { hold: { label: "Quieto", options: { ring: "El anillo", sun: "El engranaje del centro" } } },
  readouts: { a: "Brazo", s: "Engranaje del centro", r: "Anillo" },
  speed: { label: "Velocidad del brazo" },
  how: [
    "El anillo está quieto y el brazo gira. El engranaje pequeño rueda por dentro del anillo. Al rodar, gira en su pasador, y sus dientes empujan el engranaje del centro.",
    "El engranaje del centro gana una vuelta por el brazo, que lleva el engranaje pequeño a su alrededor. Gana más vueltas por el giro del engranaje pequeño. El anillo tiene muchos más dientes que el engranaje del centro, así que esa parte extra es grande, y el engranaje del centro da varias vueltas por cada vuelta del brazo.",
    "Ahora mantén quieto el engranaje del centro y suelta el anillo. El engranaje pequeño rueda sobre el engranaje del centro y empuja el anillo. El anillo es grande, así que solo gira un poco más rápido que el brazo. Prueba El anillo, luego El engranaje del centro, y compara los números en pantalla."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown muestra solo los dos engranajes, el engranaje pequeño y el brazo. El disco detrás del anillo que lo sujeta al pasador del centro, la placa de atrás, la base, los tamaños y el número de dientes son inventados.",
  values: {},
  text: "Otra forma simple del tren epicicloidal, en la que el brazo, D, lleva un piñón, B, que engrana tanto con una rueda de dientes rectos, A, como con una rueda anular, C, ambas concéntricas con el eje del brazo. Cualquiera de las ruedas, A, C, puede quedar fija, y la revolución del brazo y del piñón dará movimiento a la otra rueda."
});
