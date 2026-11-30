M507.tr(308, {
  title: "Escape de péndulo libre",
  lede: "Aquí el péndulo oscila casi libre. Una palanca mantiene quieta la rueda de escape. Una vez en cada oscilación hacia la izquierda, un dedito del péndulo, llamado uña, suelta la palanca, y un diente da al péndulo un único empujón.",
  alt: "Una rueda pequeña con cinco dientes curvos, sujeta en un soporte fijo. Alrededor cuelga un marco ancho de péndulo, con una barra plana que cruza por debajo de la rueda. En la barra hay un bloque pequeño, justo debajo de la rueda, y un dedito articulado más abajo. Una palanca larga cuelga de un pasador situado arriba y a la derecha de la rueda. Su brazo corto llega a la parte de arriba de la rueda y su cola larga baja hasta el dedito.",
  parts: {
    wheel: { name: "Rueda de escape", note: "Un peso, que no se ve, intenta hacerla girar en el sentido de las agujas del reloj. Sus dientes son láminas curvas. Fíjate en el diente rojo, que avanza un lugar cada dos pulsos." },
    lever: { name: "Palanca de bloqueo", note: "Se mece en un pasador fijo. El tope de su brazo corto cae delante de un diente en la parte de arriba de la rueda y lo sujeta. Su cola larga cuelga hasta la uña." },
    pallet: { name: "Paleta", note: "Un bloque en el péndulo, justo debajo de la rueda. Es la única pieza que la rueda empuja alguna vez. Fíjate en cómo un diente golpea su extremo derecho." },
    click: { name: "Uña", note: "Un dedito pequeño articulado en el péndulo. Al ir hacia la izquierda está rígido y empuja la cola de la palanca. Al ir hacia la derecha se vuelca y se cuela bajo la cola." },
    pend: { name: "Péndulo", note: "Un marco ancho que cuelga de un pasador y lleva la paleta y la uña, con una lenteja pesada debajo. Su largo decide con qué rapidez oscila." }
  },
  controls: { len: { label: "Largo del péndulo", presets: { "340": "Corto", "375": "Medio", "410": "Largo" } } },
  readouts: { beat: "Pulsos", swing: "Oscilación" },
  how: [
    "La rueda intenta girar en el sentido de las agujas del reloj, pero el tope de la palanca está delante del diente de arriba y lo sujeta. El péndulo oscila de un lado a otro por debajo, y casi todo el tiempo no toca nada.",
    "Cuando el péndulo oscila hacia la izquierda, la uña encuentra la cola de la palanca y la aparta. Eso levanta el tope y la rueda queda libre. Un diente de la parte de abajo de la rueda choca con el extremo derecho de la paleta y empuja el péndulo hacia la izquierda, hacia donde ya va. Luego la uña se escapa de debajo de la cola, la palanca vuelve a caer y el tope atrapa el siguiente diente.",
    "En la oscilación de vuelta hacia la derecha, la uña solo se vuelca y pasa por debajo de la cola. No se suelta nada, así que el péndulo recibe un empujón cada dos pulsos. Su largo marca el ritmo. Prueba Corto, luego Largo, y cuenta los pulsos."
  ],
  note: "Este modelo está reconstruido a partir del dibujo y de la descripción de Brown. La parte de arriba del péndulo, la lenteja, la placa de atrás, el pasador en el que descansa la palanca y las medidas son inventados. La forma exacta del brazo corto de la palanca y de su tope es una suposición, porque el dibujo es difícil de leer ahí. De las dos clavijas pequeñas junto a la uña en el dibujo, solo se muestra aquella en la que descansa. Se toma la uña como tan ligera que llevarla no cuesta nada al péndulo. El peso que hace girar la rueda no está y su fuerza se toma como constante. Las piezas se deslizan unas sobre otras sin roce, y solo el péndulo y la rueda se frenan un poco.",
  values: { " a min": " por min" },
  text: "Un escape de péndulo libre, que deja el péndulo, P, libre o separado de la rueda de escape, salvo en el momento de recibir el impulso y de desbloquear la rueda. Hay una sola paleta, I, que recibe impulso solo durante las vibraciones del péndulo hacia la izquierda. La palanca, Q, bloquea la rueda de escape hasta poco antes del momento de dar el impulso, cuando la desbloquea la uña, C, unida al péndulo. Cuando el péndulo vuelve hacia la derecha, la uña, que oscila sobre un pivote, será apartada por la palanca."
});
