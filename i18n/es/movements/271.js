M507.tr(271, {
  title: "Palanca con dos uñas sobre una barra de trinquete",
  lede: "Una palanca se balancea de un lado a otro. De ella cuelgan dos pequeños ganchos, llamados uñas, que enganchan los dientes de una barra larga. Una uña tira de la barra cuando la palanca sube y la otra cuando baja. Así la barra avanza casi sin pausa.",
  alt: "Una barra larga y plana con dientes finos, como de sierra, descansa sobre una mesa baja. A la derecha, un soporte alto lleva una palanca con un mango largo inclinado hacia arriba y a la derecha. Dos ganchos largos cuelgan de la palanca y quedan a lo largo de la barra, con las puntas sobre los dientes. En el extremo izquierdo, una tira va de la barra a un pequeño carrete.",
  parts: {
    lever: { name: "Brazo oscilante", note: "Se balancea sobre un pasador del soporte. Una mano en el mango largo lo mueve. Las dos uñas cuelgan de él, una por encima del pasador y otra por debajo." },
    pawls: { name: "Dos uñas", note: "Dos ganchos largos. Fíjate en ellas: mientras una arrastra un diente, la otra se desliza hacia atrás sobre los dientes, y luego se cambian." },
    bar: { name: "Barra de trinquete", note: "Una barra con dientes de sierra. Cada diente tiene una pendiente larga y una cara corta y empinada. Las marcas rojas muestran cuánto ha avanzado." },
    reel: { name: "Tira y carrete", note: "Una tira está sujeta al extremo de la barra y llega a un pequeño carrete. El carrete gira cuando se tira de la tira." }
  },
  controls: { swing: { label: "Oscilación de la palanca", options: { "0.22": "Pequeña", "0.34": "Media", "0.46": "Grande" } } },
  readouts: { bar: "Barra", lever: "Palanca", who: "Tira" },
  speed: { label: "Velocidad de oscilación", unit: " rpm" },
  how: [
    "Mira cómo se balancea la palanca sobre su pasador. Una uña cuelga de un punto por encima del pasador y la otra de un punto por debajo. Cuando la palanca gira, los dos puntos se mueven en sentidos opuestos: uno va a la izquierda mientras el otro va a la derecha.",
    "La uña que se mueve hacia la derecha engancha un diente por su cara empinada y arrastra la barra con ella. En ese mismo momento, la otra uña se mueve hacia la izquierda. Sube por la pendiente larga de un diente y cae en el hueco siguiente. Cuando la palanca vuelve, las dos intercambian su trabajo. Así se tira de la barra en los dos movimientos y solo se detiene un instante mientras las uñas se cambian.",
    "Prueba las tres oscilaciones. Con una oscilación pequeña, cada uña tira de la barra solo cerca de un diente. Con una grande, tira de varios dientes y la barra va más deprisa."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown muestra una barra sobre una mesa, un soporte con una palanca, dos uñas largas y un carrete. La mesa, el soporte, la base, las abrazaderas, la posición de los pasadores, el tamaño de los dientes y las oscilaciones de la palanca son inventados. La barra se muestra como una tira sin fin: solo se deslizan sus dientes y las marcas rojas, así que nunca se acaba. El dibujo de Brown no dice hacia dónde avanza la barra. Aquí avanza hacia la derecha y saca la tira del carrete.",
  values: { " teeth": " dientes", "None": "Ninguna", "Both": "Las dos", "Upper pawl": "Uña de arriba", "Lower pawl": "Uña de abajo" },
  text: "Al hacer vibrar la palanca a la que están sujetas las dos uñas, se da a la barra de trinquete un movimiento rectilíneo casi continuo."
});
