M507.tr(160, {
  title: "Pedal, resorte y correa",
  lede: "Un pedal tira de una correa, y la correa da una vuelta alrededor de una rueda. Cada pisada hace girar la rueda en un sentido. Un resorte curvado levanta el pedal otra vez, y la rueda gira de vuelta en el otro sentido.",
  alt: "Un pedal plano sube inclinado hacia la derecha desde un pequeño soporte en el suelo. Una correa delgada sube desde él, recta, pasando junto a una rueda vista de canto, y está atada al extremo derecho de un resorte largo y curvado arriba. La correa da una vuelta alrededor de la rueda.",
  parts: {
    treadle: { name: "Pedal", note: "Una tabla plana que gira sobre una clavija en su extremo izquierdo. El pie empuja su extremo derecho hacia abajo." },
    band: { name: "Correa", note: "Una correa delgada atada al pedal y al resorte, y enrollada una vez alrededor de la rueda. Fíjate en la cuenta roja que viaja con ella." },
    wheel: { name: "Polea", note: "Una rueda alrededor de la cual está enrollada la correa. La correa no puede resbalar, así que la rueda gira primero en un sentido y luego en el otro. Fíjate en la franja roja." },
    spring: { name: "Resorte", note: "Una tira larga y curvada de metal elástico, sujeta con firmeza en su extremo lejano. La correa lo dobla hacia abajo. Cuando el pie se levanta, el resorte vuelve y levanta el pedal." }
  },
  controls: { wheel: { label: "Polea", options: { wide: "Ancha", narrow: "Estrecha" } } },
  speed: { label: "Pisadas", unit: " por min" },
  readouts: { drop: "Pedal", rpm: "Polea" },
  how: [
    "Pisa el pedal. Tira de la correa hacia abajo con él, y como la correa no puede resbalar en la rueda, la arrastra. La correa también dobla el resorte hacia abajo.",
    "Suelta y el resorte vuelve. Tira de la correa hacia arriba y levanta el pedal, listo para el empujón siguiente. Ahora la rueda gira en el otro sentido. La cuenta roja de la correa muestra que la correa se mueve la misma distancia que el pedal.",
    "Una rueda que se gira así de un lado a otro puede mover un torno o una piedra de afilar. Prueba la rueda ancha, luego la estrecha, y compara cuánto gira la rueda en cada empujón."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La base, los soportes de las clavijas, el poste detrás de la rueda y la pared que sujeta el resorte son inventados. La correa sube recta y está atada al resorte en un lugar fijo, y el pedal se mueve solo en vez de por un pie. El resorte se dobla como una tira elástica sujeta por un extremo. Todas las medidas son inventadas. La rueda estrecha se añadió para mostrar el efecto del tamaño.",
  values: {},
  text: "Movimiento curvilíneo alternativo convertido en movimiento circular alternativo. Cuando se ha pisado el pedal, el resorte de arriba lo eleva para el golpe siguiente; la correa de unión da una vuelta alrededor de la polea, a la que da movimiento."
});
