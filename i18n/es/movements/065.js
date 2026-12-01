M507.tr(65, {
  title: "Tope de levas y clavijas con palanca de freno",
  lede: "Una rueda que gira todo el tiempo hace avanzar una segunda rueda un pasito en cada vuelta. Entre un paso y otro, la segunda rueda queda bloqueada y no puede moverse sola. Lo usan los contadores y las máquinas que hacen avanzar el trabajo paso a paso.",
  alt: "Dos discos, uno junto al otro, sobre una placa vertical. El disco de la izquierda lleva un brazo que barre la cara del disco de la derecha, que tiene un anillo de clavijas cortas. Debajo, una palanca sobre un pasador tiene un diente en punta entre dos clavijas en un extremo y se apoya en el borde del disco izquierdo por el otro.",
  parts: {
    drive: { name: "Disco motor", note: "Gira todo el tiempo. Una muesca cortada en su borde deja que la palanca de freno se mueva, pero solo mientras el brazo está empujando." },
    studs: { name: "Rueda de clavijas", note: "Un disco con clavijas cortas que sobresalen de su cara. Avanza una clavija cada vez. Fíjate en la clavija roja." },
    tappet: { name: "Brazo empujador", note: "Está fijo al disco motor y se extiende sobre la rueda de clavijas. Una vez por vuelta engancha una clavija y la empuja. Un brazo así se llama empujador." },
    lever: { name: "Palanca de freno", note: "Oscila sobre un pasador fijo. Su diente se mete entre dos clavijas y bloquea la rueda de clavijas. El borde del disco motor lo mantiene ahí." }
  },
  controls: { n: { label: "Clavijas en la rueda" } },
  readouts: { t: "Motor", s: "Rueda de clavijas" },
  how: [
    "El disco motor gira todo el tiempo. Una vez por vuelta, su brazo barre la rueda de clavijas, engancha una clavija y la empuja hacia abajo. Eso hace avanzar la rueda de clavijas exactamente una clavija. Luego el brazo se aparta y la rueda de clavijas se detiene.",
    "Mientras la rueda de clavijas espera, el diente de la palanca de freno está entre dos clavijas. La palanca no puede inclinarse, porque su otro extremo está apretado contra el borde del disco motor. Justo cuando el brazo empieza a empujar, una muesca del borde llega a la palanca. Una clavija empuja el diente hacia abajo y el otro extremo de la palanca sube hasta la muesca. Al seguir avanzando la muesca, su lado inclinado vuelve a empujar ese extremo hacia abajo, y el diente sube otra vez delante de la siguiente clavija.",
    "Así, la rueda de clavijas necesita tantas vueltas del disco motor como clavijas tiene para dar una vuelta completa. Prueba 8 clavijas, luego 12, y cuenta las vueltas que da la clavija roja en un recorrido completo."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown no da medidas, así que los tamaños de los discos, del brazo, de la muesca y de la palanca, la forma del diente y la placa vertical que lo sostiene todo son inventados. La opción de 8 o 12 clavijas se añadió para mostrar qué cambia.",
  values: { " turn": " vuelta", " turns": " vueltas", " stud": " clavija", " studs": " clavijas" },
  text: "El disco o rueda de la izquierda, C, es la rueda motriz, en la que está fijo el empujador, A. El otro disco o rueda, D, tiene una serie de clavijas equidistantes que sobresalen de su cara. Cada rotación del empujador, al actuar sobre una de las clavijas de la rueda D, hace que esta última rueda se mueva la distancia de una clavija. Para que no se exceda, hay dispuesto un tope en forma de palanca sobre un centro fijo. Este tope actúa en una muesca cortada en la rueda C, y en el instante en que el empujador A golpea una clavija, dicha muesca queda frente a la palanca. Al girar la rueda D, el extremo situado entre las clavijas es empujado hacia fuera y el otro extremo entra en la muesca; pero en cuanto el empujador deja la clavija, la palanca es de nuevo forzada hacia arriba delante de la siguiente clavija, y allí es mantenida por la periferia de C que presiona su otro extremo."
});
