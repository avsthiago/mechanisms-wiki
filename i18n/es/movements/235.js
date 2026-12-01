M507.tr(235, {
  title: "Brazo con gancho y rueda de trinquete",
  lede: "Un brazo largo oscila arriba y abajo. Un gancho articulado en su extremo, llamado gatillo, atrapa una punta de una rueda en forma de estrella y la empuja al subir el brazo. Al bajar, el gancho se pliega y se aparta. Así la rueda solo gira en un sentido.",
  alt: "Una rueda en forma de estrella con seis puntas afiladas. Abajo y a la derecha, un brazo largo casi horizontal, articulado en su extremo derecho. Un gancho puntiagudo está articulado en el extremo izquierdo del brazo e inclinado hacia la estrella. Un pequeño resorte en espiral bajo el brazo une la cola del gancho con el brazo. Un dedo curvo cuelga de un pasador sobre la estrella y descansa entre dos puntas de su lado izquierdo.",
  parts: {
    wheel: { name: "Rueda de estrella", note: "Una rueda con seis puntas afiladas, como una estrella. Es empujada punta a punta. Fíjate en la marca roja de su cara." },
    arm: { name: "Brazo oscilante", note: "Una barra larga articulada en su extremo derecho. Oscila arriba y abajo y lleva el gatillo." },
    tappet: { name: "Gatillo", note: "Un gancho puntiagudo articulado en el brazo. Al subir, su punta empuja la estrella. Al bajar, se pliega y se desliza sobre la siguiente punta. Míralo." },
    click: { name: "Dedo de sujeción", note: "Un dedo curvo en un pasador fijo, apoyado entre dos puntas de la estrella. Deja que la estrella gire hacia delante y le impide girar hacia atrás." },
    spring: { name: "Resorte pequeño", note: "Un resorte en espiral que va de la cola del gatillo al brazo. Mantiene el gatillo contra un pasador de tope y se estira cuando el gatillo se pliega." }
  },
  controls: { swing: { label: "Recorrido del brazo", unit: "°", presets: { 8: "Pequeño", 26: "Medio", 40: "Amplio" } } },
  speed: { label: "Balanceos", unit: " por min" },
  readouts: { arm: "Brazo", wheel: "Rueda", teeth: "Avance" },
  how: [
    "El brazo largo sube y luego baja. Un gancho puntiagudo llamado gatillo está articulado en su extremo izquierdo e inclinado hacia la estrella. Un pequeño resorte bajo el brazo mantiene el gancho contra un pasador de tope.",
    "Al subir, la punta del gancho encuentra la parte de abajo de una punta de la estrella. El pasador de tope no deja ceder al gancho, así que empuja la estrella. Al bajar, el gancho encuentra la parte de arriba de la siguiente punta. Ahora sí puede ceder. Se pliega hacia fuera, se desliza alrededor de la punta y el resorte lo vuelve a tirar. Un dedo curvo en un pasador fijo impide que la estrella gire hacia atrás.",
    "Prueba el recorrido Pequeño. El gancho nunca llega a la estrella, así que esta no se mueve. Luego prueba Medio y Amplio. La estrella avanza una punta por cada balanceo, porque el gancho suelta una punta cuando la ha sacado de su camino."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown dibuja el gatillo tendido a lo largo del brazo. Aquí se inclina hacia arriba desde el extremo del brazo, para que al plegarse su punta se aparte de la estrella. Brown muestra el resorte como un alambre fino enrollado. Aquí es una espiral. El pasador de tope del gatillo, la placa de detrás, los pasadores, los tamaños y las formas exactas del gancho y del dedo están inventados. Brown no dice qué es el dedo curvo. Aquí es un dedo de sujeción que descansa sobre la estrella por su propio peso.",
  values: { " point": " punta", " points": " puntas" },
  text: "La oscilación del brazo con gatillo produce un movimiento rotatorio intermitente de la rueda de trinquete. El pequeño resorte en la parte inferior del brazo con gatillo mantiene el gatillo en la posición mostrada en el dibujo mientras el brazo sube, pero le permite pasar sobre los dientes en el movimiento de regreso."
});
