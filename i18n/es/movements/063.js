M507.tr(63, {
  title: "Rueda contadora de saltos",
  lede: "Un disco gira despacio y sin parar, pero la rueda de estrella que tiene al lado se queda quieta y luego salta. Cada salto la hace avanzar exactamente una punta. Así es fácil contar las vueltas, y por eso lo usan los contadores y los cuentavueltas.",
  alt: "Una palanca larga, la palanca de caída, está sujeta por su extremo izquierdo con un resorte de lámina. Un tornillo grande de la palanca lleva una uña cuya punta está en un hueco de una rueda de estrella de doce puntas. El pie en punta de la palanca descansa sobre una clavija de un disco que está a la derecha.",
  parts: {
    disc: { name: "Disco con clavijas", note: "Gira sin parar. Cada clavija levanta el pie de la palanca de caída y luego se escapa por debajo de él." },
    star: { name: "Rueda de estrella", note: "La rueda que cuenta. Solo se mueve cuando la uña la empuja. Fíjate en la marca roja para contar los saltos." },
    pawl: { name: "Uña", note: "Un dedo que empuja la estrella, llamado uña. Cuelga del tornillo de la palanca de caída. Su panza redonda cuelga sobre el disco, así que las clavijas también la levantan." },
    drop: { name: "Palanca de caída", note: "Una palanca sujeta por el resorte de lámina en su extremo izquierdo. Las clavijas levantan su pie en punta. Lleva el tornillo del que cuelga la uña y una clavija pequeña que cae sobre el brazo de la uña." },
    spring: { name: "Resorte", note: "Una tira plana de acero elástico. Se dobla cuando se levanta la palanca de caída y luego la lanza hacia abajo otra vez." }
  },
  controls: { pins: { label: "Clavijas en el disco", options: { "1": "1 clavija", "2": "2 clavijas", "3": "3 clavijas" } } },
  speed: { label: "Velocidad del disco", unit: " rpm" },
  readouts: { disc: "Disco", star: "Rueda de estrella" },
  how: [
    "El disco gira todo el tiempo. Una clavija sube por debajo de la palanca amarilla y de la panza redonda de la uña roja, y las levanta despacio a las dos. El resorte de lámina de la izquierda se dobla. La punta de la uña sube y sale de su hueco.",
    "La clavija se escapa primero por debajo de la panza de la uña. La uña cae, y su punta entra en el siguiente hueco de la estrella. Un momento después la clavija se escapa por debajo del pie de la palanca. El resorte lanza la palanca hacia abajo muy deprisa. La punta de la uña queda atrapada en su hueco, así que empuja la estrella una punta. La clavija pequeña de la palanca cae sobre el brazo de la uña y mantiene la punta hundida en el hueco. Entonces la estrella espera, quieta, hasta que llega la siguiente clavija.",
    "Por despacio que gire el disco, cada salto es igual de rápido, así que el conteo es fácil de leer. Prueba 1 clavija, luego 3. Cuenta cuántas puntas avanza la estrella por cada vuelta del disco."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown dice que la palanca de caída y la uña están sostenidas por un resorte a la izquierda, así que aquí toda la palanca oscila sobre ese resorte. El tornillo grande va sobre la palanca y es la bisagra de la uña. Si el tornillo estuviera fijo a la placa, la uña nunca podría llegar al siguiente hueco. Brown dibuja la uña plana junto a la estrella. Aquí está justo delante de la estrella, y solo su punta llega hasta los huecos. Así su panza puede pasar por encima de las puntas de la estrella cuando la uña cae. La placa, el bloque que sujeta el resorte y todos los tamaños son inventados.",
  values: { " turns": " vueltas", " point": " punta", " points": " puntas" },
  text: "Movimiento rotatorio a saltos o intermitente, usado para contadores y cuentarrevoluciones. La palanca de caída y la uña unida a ella, sostenidas por un resorte a la izquierda, son levantadas por clavijas del disco de la derecha. Las clavijas se escapan primero de la uña, que cae en el siguiente espacio de la rueda de estrella. Cuando la clavija se escapa de la palanca de caída, el resorte la lanza de pronto hacia abajo, y la clavija que lleva golpea la uña, la cual, por su acción sobre la rueda de estrella, le da rápidamente una parte de una revolución. Esto se repite cada vez que pasa una clavija."
});
