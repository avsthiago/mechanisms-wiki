M507.tr(49, {
  title: "Trinquetes que giran en un solo sentido desde un eje oscilante",
  lede: "Un eje horizontal se balancea de un lado a otro, como el mango de una bomba. Dos trinquetes convierten ese balanceo en un giro constante de un eje vertical. El eje vertical siempre gira en el mismo sentido, hacia el lado que se mueva el mango.",
  alt: "Dos engranajes cónicos, uno frente al otro, en un eje horizontal, engranan con un engranaje cónico de un eje vertical que está encima. Fuera de cada engranaje lateral hay una rueda de trinquete, y un brazo del eje lleva una uña apoyada en ella. Un mango cuelga del centro del eje horizontal.",
  parts: {
    shaft: { name: "Eje oscilante", note: "El mango balancea este eje hacia un lado y luego hacia el otro. Los dos brazos están fijos a él y oscilan con él." },
    gears: { name: "Engranajes laterales y trinquetes", note: "Dos engranajes sueltos en el eje oscilante. Cada uno tiene fija una rueda con dientes inclinados, llamada rueda de trinquete." },
    pawl: { name: "Uñas", note: "Una uña es un dedo que se apoya en los dientes del trinquete. Empuja en un sentido y resbala en el otro. Busca la que se pone roja: es la que está empujando." },
    top: { name: "Eje conducido", note: "El eje vertical, movido por los dos engranajes laterales por turnos. El puntero oscuro muestra que siempre va en el mismo sentido." }
  },
  controls: { swing: { label: "Balanceo del mango", presets: { 15: "Mínimo", 40: "Pequeño", 90: "Amplio" } } },
  speed: { label: "Velocidad del balanceo", unit: " por min" },
  readouts: { in: "Mango", out: "Vertical" },
  how: [
    "El mango balancea el eje horizontal hacia un lado y luego hacia el otro. Dos engranajes inclinados, uno frente al otro, están sueltos en ese eje. Los dos encajan en un tercer engranaje del eje vertical. Cada engranaje suelto tiene fija una rueda con dientes inclinados, llamada rueda de trinquete.",
    "Un brazo en cada extremo del eje oscilante lleva un dedo llamado uña. Cuando el eje oscila hacia un lado, una uña engancha un diente del trinquete y hace girar su engranaje. La otra uña sube por los dientes inclinados y los salta con un clic. Cuando el eje vuelve, las uñas se cambian el trabajo. Los dos engranajes están en lados opuestos del engranaje vertical, así que los dos empujones lo hacen girar en el mismo sentido.",
    "La uña que está empujando se pone roja. Después de cada cambio de sentido hay una breve espera mientras la uña cae de nuevo sobre un diente. Prueba el balanceo Mínimo. Las uñas ya no llegan al siguiente diente, así que el eje vertical se detiene. Luego prueba Amplio y compara."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown no muestra ningún mango, así que se añadió uno para balancear el eje. El armazón, la barra que sujeta el extremo superior del eje vertical, el disco con el puntero oscuro, los tamaños y el número de dientes son inventados. Un eje vertical de verdad seguiría girando un poco entre empujones. Aquí se detiene de golpe.",
  values: { " turns": " vueltas" },
  text: "El movimiento circular alterno del eje horizontal produce un movimiento giratorio continuo del eje vertical, mediante las ruedas de trinquete sujetas a los engranajes cónicos, con los dientes de trinquete de las dos ruedas puestos en sentidos opuestos, y con las uñas actuando en direcciones opuestas. Los engranajes cónicos y las ruedas de trinquete están sueltos en el eje, y las uñas están unidas a brazos firmemente sujetos al eje."
});
