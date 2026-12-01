M507.tr(315, {
  title: "Péndulo cónico",
  lede: "Un péndulo que gira en círculo en vez de oscilar de un lado a otro. Su varilla describe un cono. Un reloj movido así marcha con suavidad, sin ningún tictac.",
  alt: "Una varilla cuelga de un alambre fino bajo un bloque. Cerca de su extremo de abajo lleva un peso redondo y pesado. La varilla se inclina hacia un lado. Su extremo pasa entre dos barras de un brazo en lo alto de un eje vertical. El eje tiene un disco plano y un engranaje cónico, y está sobre un bloque en el suelo.",
  parts: {
    spindle: { name: "Eje motor", note: "Un eje vertical que giran las ruedas del reloj mediante el engranaje cónico de su pie. Lleva el brazo en su giro." },
    arm: { name: "Brazo", note: "Dos barras en lo alto del eje con un hueco entre ellas. La varilla está en el hueco y puede deslizarse por él, así que el brazo empuja la varilla en su giro pero no fija hasta dónde se aleja." },
    rod: { name: "Varilla del péndulo", note: "La varilla cuelga de un trozo corto de alambre redondo. El alambre se dobla con facilidad en cualquier dirección, así que la varilla puede inclinarse hacia donde sea." },
    bob: { name: "Lenteja del péndulo", note: "El peso grande de la varilla. Fíjate en cómo da vueltas en círculo y sube un poco cuando aumentas la velocidad." }
  },
  speed: { label: "Velocidad del eje" },
  readouts: { cone: "Inclinación", rise: "La lenteja sube" },
  how: [
    "El eje motor hace girar el brazo. El brazo empuja la varilla en su giro, y la varilla se inclina hacia fuera y barre un cono. El peso grande, llamado lenteja, da vueltas en un círculo horizontal. Nunca se detiene ni vuelve atrás, así que nada hace tictac.",
    "Para girar en círculo hace falta un tirón hacia el centro. La varilla inclinada lo da: el peso cuelga del alambre, y la inclinación convierte parte de ese tirón en uno hacia dentro. Girar más rápido necesita más tirón hacia dentro, así que la varilla se inclina más y la lenteja sube. Un péndulo de verdad tan largo como una regla tendría que dar una vuelta por segundo, más o menos.",
    "Por debajo de cierta velocidad la varilla cuelga recta. Justo por encima, un cambio pequeño de velocidad produce un gran cambio de inclinación. Mueve la velocidad de la más lenta a la más rápida y fíjate en cómo se abre el cono."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Las barras del brazo son inventadas, para que la varilla pueda deslizarse hacia fuera al inclinarse más; Brown no muestra cómo se sujeta el extremo de la varilla. El bloque del suelo y las medidas son inventados, y las ruedas del reloj que mueven el engranaje cónico no están. La inclinación se calcula para un péndulo tan largo como una regla, tratando la varilla como si no pesara. Las velocidades son solo aquellas a las que la varilla aún llega al brazo.",
  text: "Péndulo cónico, colgado de un trozo fino de alambre redondo. Su extremo de abajo está conectado a un brazo unido a un eje vertical giratorio, que lo hace girar en círculo. La varilla del péndulo describe un cono en su revolución."
});
