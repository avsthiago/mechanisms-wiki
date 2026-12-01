M507.tr(504, {
  title: "Paradoja de Ferguson",
  lede: "Tres engranajes finos están en un mismo pasador y los mueve el mismo engranaje grueso. Cuando el brazo los lleva alrededor, uno avanza despacio hacia delante, uno avanza despacio hacia atrás y uno no gira nada. Parece imposible, y por eso se llama paradoja.",
  alt: "Visto de lado: un pedestal bajo con un engranaje fijo encima. Un brazo plano sale del pedestal hacia la derecha. En el brazo hay un engranaje grueso, junto al engranaje fijo, y más allá tres engranajes finos apilados en un mismo pasador.",
  parts: {
    arm: { name: "Brazo", note: "Gira alrededor de lo alto del pedestal y lleva dos pasadores verticales. Su velocidad la fija el control de velocidad." },
    fixed: { name: "Engranaje fijo", note: "Fijado al pedestal. Nunca gira." },
    thick: { name: "Engranaje grueso", note: "Rueda alrededor del engranaje fijo mientras el brazo lo lleva. Es lo bastante grueso para mover los tres engranajes finos a la vez." },
    top: { name: "Engranaje de arriba", note: "Tiene un diente más que el engranaje fijo. Fíjate en cómo su diente rojo avanza despacio en el mismo sentido que el brazo." },
    mid: { name: "Engranaje del medio", note: "Tiene el mismo número de dientes que el engranaje fijo. Su diente rojo siempre apunta al mismo lado, como la aguja de una brújula." },
    low: { name: "Engranaje de abajo", note: "Tiene un diente menos que el engranaje fijo. Su diente rojo avanza despacio hacia atrás." }
  },
  readouts: { e: "Engranaje de arriba", f: "Engranaje del medio", g: "Engranaje de abajo" },
  speed: { label: "Velocidad del brazo" },
  how: [
    "El brazo gira alrededor del pedestal. El engranaje grueso rueda sobre el engranaje fijo, así que gira en su pasador. Pasa ese giro a los tres engranajes finos, haciéndolos girar hacia atrás en su pasador mientras el brazo los lleva hacia delante.",
    "El engranaje fijo tiene 20 dientes. El engranaje del medio también tiene 20, así que su giro hacia atrás cancela exactamente la vuelta del brazo hacia delante. Su diente rojo sigue apuntando al mismo lado. El engranaje de arriba tiene 21 dientes, así que gira hacia atrás un poco demasiado despacio y acaba avanzando despacio hacia delante. El de abajo tiene 19, gira hacia atrás un poco demasiado rápido y avanza despacio hacia atrás.",
    "Los tres dientes rojos empiezan casi alineados. Deja que el brazo dé algunas vueltas y míralos separarse. El engranaje de arriba necesita 21 vueltas del brazo para dar una vuelta, y el de abajo necesita 19 para dar una vuelta en el otro sentido."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown, con los números de dientes que él da. Los tres engranajes finos son todos del mismo tamaño, así que sus dientes son muy ligeramente distintos en tamaño. El juguete real se hacía igual. El número de dientes del engranaje grueso, los dientes y franjas rojos y los tamaños son inventados.",
  values: {},
  text: "\"La paradoja mecánica de Ferguson\", ideada para mostrar una propiedad curiosa del tren epicicloidal. La rueda, A, está fijada en un perno inmóvil alrededor del cual gira el brazo, C, D. En este brazo hay dos pasadores, M, N, y en uno de ellos está ajustada suelta una rueda gruesa, B, que engrana con A, y en el otro hay tres ruedas sueltas, E, F, G, todas engranando con B. Cuando el brazo, C, D, se gira sobre el perno, se da movimiento a las tres ruedas, E, F, G, sobre su eje común, a saber, el pasador, N; las tres forman, con la rueda intermedia, B, y la rueda, A, tres trenes epicicloidales distintos. Supóngase que A tiene veinte dientes, F veinte, E veintiuno y G diecinueve; al girar el brazo, E, C, D, F parecerá no girar sobre su eje, pues cualquier punto de su circunferencia apuntará siempre en una sola dirección, mientras que E parecerá girar despacio en un sentido y G en el otro, lo que, una aparente paradoja, dio origen al nombre del aparato."
});
