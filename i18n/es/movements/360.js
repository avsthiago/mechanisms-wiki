M507.tr(360, {
  title: "Balancín, tambor y trinquete",
  lede: "Un balancín oscila de un lado a otro, pero la gran rueda de detrás gira en un solo sentido. Un cordón del balancín hace girar un tambor adelante y atrás, y un pequeño gancho del tambor, llamado uña, empuja una rueda dentada, llamada rueda de trinquete, en un solo sentido. Así un movimiento de vaivén se convierte en un giro continuo.",
  alt: "Un balancín con una pieza curva en cada extremo oscila sobre un poste vertical. Un cordón del extremo derecho baja alrededor de un tambor. Una rueda dentada está dentro del tambor con un gancho presionando sus dientes, y una gran rueda con radios gira detrás. Un peso cuelga de un cordón en el extremo izquierdo.",
  parts: {
    beam: { name: "Balancín oscilante", note: "Oscila sobre lo alto del poste. Una pieza curva en cada extremo deja que los cordones se envuelvan sin doblarse." },
    rope: { name: "Cordones", note: "El cordón derecho corre alrededor del tambor. El cordón izquierdo lleva una bola que cuelga recta hacia abajo." },
    drum: { name: "Tambor", note: "El tambor está suelto en el eje. El cordón lo hace girar adelante y atrás, y lleva la uña." },
    pawl: { name: "Uña", note: "Un pequeño gancho fijo al tambor. Empuja la rueda de trinquete en un sentido y resbala por encima de los dientes en el otro." },
    ratchet: { name: "Rueda de trinquete", note: "Una rueda con dientes inclinados, fija al eje. La uña la empuja en un sentido y salta sobre sus dientes en el otro. Mírala." },
    wheel: { name: "Rueda grande y eje", note: "Es pesada, así que una vez que gira sigue girando mientras la uña resbala hacia atrás." }
  },
  controls: { sw: { label: "Cuánto oscila el balancín", presets: { 8: "Poco", 14: "Medio", 20: "Mucho" } } },
  speed: { label: "Oscilaciones del balancín", unit: " por min" },
  readouts: { b: "Balancín", d: "Tambor", f: "Rueda grande" },
  how: [
    "Mira el cordón del extremo derecho del balancín. Cuando ese extremo sube, el cordón hace girar el tambor en un sentido. Cuando baja, el tambor gira de vuelta. El tambor solo se mece.",
    "La uña está fija al tambor y descansa contra los dientes de la rueda de trinquete. Al ir en un sentido empuja un diente y hace girar la rueda, y con ella la rueda grande. Al volver resbala sobre los dientes con un clic y deja la rueda en paz. La pesada rueda grande sigue girando entre tanto.",
    "Prueba una oscilación pequeña, luego una grande. Una oscilación mayor hace girar más el tambor, así que la uña empuja más dientes en cada carrera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El balancín lo mueve una mano o una manivela que no se ven. El poste, la base y los dos cojinetes se añadieron para que se sostenga, y los tamaños, el número de dientes y el rozamiento de la rueda grande son inventados. El cordón está atado por los dos extremos, así que la bola solo cuelga y sigue el extremo izquierdo del balancín.",
  text: "Movimiento giratorio continuo a partir de uno oscilante. Al hacer vibrar el balancín, el tambor al que está unido el cordón, que trabaja suelto en el eje del volante de inercia, da movimiento a dicho eje por medio de la uña y la rueda de trinquete, estando la uña unida al tambor y la rueda de trinquete fija al eje."
});
