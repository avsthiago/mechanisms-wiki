M507.tr(76, {
  title: "Empujador contador de vueltas",
  lede: "Una clavija de una rueda grande da un golpe a una palanca una vez por vuelta. La palanca levanta un dedo articulado, que hace avanzar un diente a una rueda dentada. Así, la rueda dentada cuenta las vueltas de la rueda grande.",
  alt: "Una rueda dentada a la izquierda. A su derecha, una palanca horizontal gira sobre un pasador fijo, con un dedo articulado en su extremo izquierdo metido bajo los dientes. Detrás, parte de una rueda grande lleva una clavija que cae sobre el extremo derecho de la palanca. Un segundo dedo, arriba a la izquierda, descansa en los dientes.",
  parts: {
    big: { name: "Rueda grande", note: "La rueda cuyas vueltas se cuentan. La clavija de su cara golpea la palanca una vez por vuelta." },
    wheel: { name: "Rueda de trinquete", note: "Una rueda con dientes inclinados, llamada trinquete. Avanza un diente por cada vuelta de la rueda grande. Fíjate en el diente rojo." },
    finger: { name: "Uña articulada", note: "Un dedo, llamado uña, articulado al extremo de la palanca. Al subir, levanta un diente. Al bajar, se pliega hacia atrás y resbala sobre los dientes." },
    lever: { name: "Palanca", note: "Gira sobre un pasador fijo, llamado empujador. La clavija empuja su extremo derecho hacia abajo, así que su extremo izquierdo sube." },
    click: { name: "Uña de retención", note: "Un dedo en un pasador fijo, llamado uña de retención. Deja que la rueda contadora gire hacia delante y le impide resbalar hacia atrás." }
  },
  controls: { studs: { label: "Clavijas en la rueda grande", options: { "1": "1 clavija", "2": "2 clavijas" } } },
  speed: { label: "Rueda grande", unit: " rpm" },
  readouts: { turns: "Rueda grande", teeth: "Rueda de trinquete" },
  how: [
    "La rueda grande gira despacio. Una vez por vuelta, su clavija cae sobre el extremo derecho de la palanca y lo empuja hacia abajo. La palanca gira sobre su pasador, así que su extremo izquierdo sube.",
    "El dedo articulado en el extremo izquierdo se engancha bajo un diente y lo levanta, así que la rueda contadora gira un poco. Luego la clavija se desliza fuera del extremo de la palanca. El extremo izquierdo, más pesado, vuelve a caer por su propio peso. Al bajar, el dedo se pliega hacia atrás sobre el siguiente diente y cae debajo de él. Mientras tanto, la uña de retención mantiene quieta la rueda contadora.",
    "Cuenta las vueltas de la rueda grande y los dientes de la rueda contadora. Coinciden siempre. Prueba 2 clavijas. Ahora la rueda avanza dos dientes por cada vuelta."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La palanca está dibujada como una barra recta en vez de la forma que da Brown, y la rueda grande se muestra entera pero más pequeña. Las placas, el poste, el pasador de tope bajo la palanca, los tamaños y el número de dientes son inventados. La palanca cae libremente, sin rebotar.",
  values: { " turn": " vuelta", " turns": " vueltas", " tooth": " diente", " teeth": " dientes" },
  text: "Es otro artificio para registrar o contar revoluciones. Un empujador, B, apoyado en el pivote fijo, C, es golpeado en cada revolución de la rueda grande (representada en parte) por una clavija, D, unida a dicha rueda. Esto hace que el extremo del empujador próximo a la rueda de trinquete, A, sea levantado y haga girar la rueda la distancia de un diente. El empujador vuelve por su propio peso a su posición original después de que la clavija D ha pasado, estando el extremo articulado para permitirle pasar los dientes de la rueda de trinquete."
});
