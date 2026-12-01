M507.tr(368, {
  title: "Trazar una espiral en un cilindro",
  lede: "Una manivela hace girar un cilindro y, al mismo tiempo, desliza hacia abajo una punta de marcar a su lado. La punta traza una línea que se enrolla en el cilindro como la rosca de un tornillo. Como una sola manivela mueve las dos cosas, el giro y el deslizamiento siempre van a la par.",
  alt: "Sobre una mesa, una manivela hace girar un eje horizontal con un engranaje recto y un engranaje cónico. El engranaje cónico hace girar otro engranaje cónico plano y su eje vertical, que baja a través de la mesa hasta un cilindro pálido debajo. El engranaje recto mueve una barra dentada vertical que se desliza hacia abajo a través de la mesa y lleva un brazo con una punta roja que toca el cilindro, y que traza una línea oscura inclinada.",
  parts: {
    drive: { name: "Manivela y engranaje recto", note: "Al girar la manivela giran el eje horizontal, el engranaje recto que lleva y el engranaje cónico vertical de su extremo." },
    bevel: { name: "Engranajes cónicos", note: "Dos engranajes con dientes inclinados que giran el movimiento en una esquina. El plano hace girar el eje vertical del cilindro." },
    cyl: { name: "Cilindro", note: "Cuelga bajo la mesa del eje vertical y gira con el engranaje cónico plano." },
    rack: { name: "Barra dentada", note: "Una barra vertical con dientes, llamada cremallera. Los dientes del engranaje recto la empujan hacia abajo a través de la mesa, y se lleva el brazo." },
    point: { name: "Punta de marcar", note: "Va en el brazo y presiona el cilindro. Mira cómo traza la línea." }
  },
  controls: { ratio: { label: "Giro del cilindro", options: { "1": "Igual que la manivela", "2": "El doble de rápido" } } },
  readouts: { turns: "Cilindro", down: "Punta desplazada" },
  how: [
    "Gira la manivela y pasan dos cosas a la vez. Los engranajes cónicos hacen girar el cilindro. El engranaje recto empuja la barra dentada hacia abajo, y la punta de marcar se desliza por el costado del cilindro.",
    "Los dos movimientos vienen de la misma manivela, así que siempre van a la par. En cada vuelta del cilindro, la punta baja la misma cantidad. Eso hace una espiral pareja, llamada hélice, como la rosca de un tornillo. Cuando la punta llega abajo, la manivela gira al revés y la punta sube por la misma línea.",
    "Los engranajes cónicos fijan cuánto gira el cilindro mientras la punta baja. Prueba Igual que la manivela, luego El doble de rápido. Con el cilindro girando más rápido, la línea se enrolla más y queda más plana."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Las patas, el cojinete del suelo bajo el cilindro, el poste detrás de la barra dentada, los tamaños y el número de dientes se inventaron. El segundo engranaje cónico, más pequeño, es un añadido para comparar. La manivela gira al revés sola en cada extremo para que el modelo siga funcionando.",
  values: { " turns": " vueltas" },
  text: "Trazado de una línea en espiral sobre un cilindro. El engranaje recto que mueve los engranajes cónicos, y que así da movimiento giratorio al cilindro, engrana también con la cremallera dentada, y por eso hace que la punta de marcar recorra el cilindro de un extremo al otro."
});
