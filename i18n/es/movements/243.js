M507.tr(243, {
  title: "Una correa para dos ejes verticales",
  lede: "Una correa toma el giro de un eje horizontal y lo pasa a dos ejes verticales a la vez. La correa se retuerce un cuarto de vuelta por el camino. Así una máquina puede mover, desde una sola fuente, ejes que apuntan en direcciones distintas.",
  alt: "Una placa plana de fondo lleva una polea grande en el centro y una polea más pequeña a cada lado. Una correa pasa por las tres, sale hasta dos ejes verticales altos, uno en cada extremo, y cruza recta entre ellos.",
  parts: {
    drive: { name: "Polea del medio", note: "Está en el eje horizontal. Es la que mueve. La correa pasa por debajo." },
    guide: { name: "Poleas guía", note: "Dos poleas pequeñas que giran la correa para que llegue a las poleas verticales. Giran al revés que la polea del medio." },
    upright: { name: "Poleas verticales", note: "Una en cada eje alto. La correa da media vuelta alrededor de cada una. Fíjate en cómo gira la franja de arriba." },
    belt: { name: "Correa", note: "Una sola correa plana sin fin. Va plana alrededor de las poleas verticales y de canto alrededor de las demás. Fíjate en cómo da la vuelta la marca roja." }
  },
  controls: { mid: { label: "Polea del medio", options: { small: "Pequeña", big: "Grande" } } },
  readouts: { mid: "Medio", up: "Ejes verticales", bd: "Velocidad de la correa" },
  how: [
    "Gira la polea del medio y la correa se mueve con ella. Pasa por las dos poleas pequeñas, sale hasta la polea alta de la izquierda, cruza recta hasta la polea alta de la derecha y vuelve. Los dos ejes altos giran en el mismo sentido.",
    "La correa se mueve a la misma velocidad en todas partes. Una polea grande gira despacio y una pequeña gira deprisa para seguirle el ritmo. Las poleas altas son más grandes que la del medio, así que giran más despacio. Donde la correa pasa de una polea plana a una vertical, se retuerce un cuarto de vuelta.",
    "Prueba la polea del medio pequeña y luego la grande. La correa avanza más despacio alrededor de la pequeña, así que los ejes altos también giran más despacio."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La placa de fondo, los cojinetes, los ejes, los tamaños y la marca roja son inventados. Brown dibuja los dos tramos de correa que cruzan por arriba casi uno encima del otro. Aquí un tramo va delante y otro detrás, para que no se toquen.",
  values: {},
  text: "Representa un modo de transmitir la fuerza de un eje horizontal a dos verticales por medio de poleas y una banda."
});
