M507.tr(118, {
  title: "Doblar la carrera",
  lede: "Un engranaje pequeño va entre dos barras dentadas, llamadas cremalleras. La cremallera de abajo está fija y la de arriba puede deslizarse. Cuando se empuja el engranaje, la cremallera de arriba se mueve el doble que el centro del engranaje. Un empujón corto da una carrera larga.",
  alt: "Un engranaje dentado está entre una barra dentada larga arriba y una barra dentada más corta abajo. Una barra inclinada de la izquierda está unida al centro del engranaje. En el extremo izquierdo una manivela con un pasador mueve la barra. Todo está apoyado contra una placa vertical.",
  parts: {
    crank: { name: "Manivela", note: "Un brazo que gira sobre un eje de la placa. Su pasador da vueltas en círculo y empuja la barra." },
    rod: { name: "Biela", note: "Una barra que va de la muñequilla al centro del engranaje. Empuja el engranaje de un lado a otro a lo largo de las cremalleras." },
    pinion: { name: "Engranaje", note: "El engranaje pequeño. Lo lleva la barra y rueda por la cremallera fija, así que gira mientras se mueve. La franja roja muestra el giro." },
    fixrack: { name: "Cremallera fija", note: "La barra dentada de abajo. Nunca se mueve. Hace girar el engranaje cuando este es empujado a lo largo de ella." },
    toprack: { name: "Cremallera deslizante", note: "La barra dentada de arriba. Se desliza por una guía y se mueve el doble que el centro del engranaje. Míralo." }
  },
  controls: { throw: { label: "Brazo de la manivela", options: { "30": "Corto", "60": "Medio", "90": "Largo" } } },
  readouts: { g: "Centro del engranaje", t: "Cremallera de arriba" },
  how: [
    "La manivela empuja la barra, y la barra lleva el engranaje de un lado a otro. El engranaje rueda sobre la cremallera fija de abajo, así que gira al avanzar. Sus dientes de arriba empujan la cremallera de arriba.",
    "Piensa en el centro del engranaje moviéndose cierta distancia. La parte de arriba de un engranaje que rueda se mueve el doble de rápido que su centro. Así la cremallera de arriba recorre el doble que el centro del engranaje, en el mismo sentido. Comprueba las dos lecturas: una es siempre el doble de la otra.",
    "Prueba Corto, luego Largo. El centro del engranaje recorre más cada vez, y la cremallera de arriba siempre recorre el doble."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown muestra solo la barra, el engranaje y las dos cremalleras. La manivela, la placa vertical, la tira guía sobre la cremallera deslizante, la base bajo la cremallera fija y todas las medidas y números de dientes son inventados. La elección del brazo de la manivela se añadió para mostrar el doble con distintas carreras.",
  text: "Un modo de doblar la longitud de la carrera de un vástago de pistón, o el radio de una manivela. Un piñón que gira sobre un eje unido a la biela engrana con una cremallera fija. Otra cremallera, llevada por una barra guía de arriba y engranada con el lado opuesto del piñón, queda libre para desplazarse hacia atrás y hacia delante. Ahora bien, como la biela comunica al piñón la longitud total de la carrera, haría que la cremallera de arriba se desplazase la misma distancia si la cremallera de abajo fuese igualmente móvil; pero como esta última es fija, el piñón se ve obligado a girar y, en consecuencia, la cremallera de arriba recorre el doble de distancia."
});
