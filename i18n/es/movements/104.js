M507.tr(104, {
  title: "Tornillo sin fin, rueda y corredera",
  lede: "Un tornillo largo, llamado tornillo sin fin, está sobre un engranaje. Gira el tornillo sin fin y el engranaje gira despacio. Gira el engranaje en su lugar y camina a lo largo del tornillo, llevando su corredera consigo. Así mueven los tornos una herramienta de corte en pasos pequeños y exactos.",
  alt: "Un tornillo largo y horizontal sujeto por los dos extremos. Debajo, una rueda dentada con un diente rojo está sobre un poste vertical. El poste está fijado a un bloque que puede deslizarse por una bancada larga marcada con rayas cortas.",
  parts: {
    screw: { name: "Tornillo sin fin", note: "Un tornillo largo con un volante de mano en un extremo. Su rosca encaja en los huecos entre los dientes de la rueda helicoidal." },
    wheel: { name: "Rueda helicoidal", note: "Un engranaje bajo el tornillo sin fin. Fíjate en el diente rojo para ver cuánto ha girado." },
    slide: { name: "Corredera", note: "Un bloque con un poste que sujeta la rueda. Corre por la bancada. El puntero rojo muestra dónde está sobre las marcas." }
  },
  controls: { drive: { label: "Gira", options: { screw: "El tornillo sin fin", wheel: "La rueda helicoidal" } } },
  readouts: { in: "Tornillo sin fin", wh: "Rueda helicoidal", sl: "Corredera" },
  speed: { label: "Velocidad de giro", unit: " rpm" },
  how: [
    "Gira el tornillo sin fin. Su rosca se desliza de lado bajo la rueda helicoidal, y cada vuelta de rosca empuja un diente. La rueda helicoidal gira, pero solo un diente por cada vuelta del tornillo sin fin. La corredera no se mueve.",
    "Ahora gira la rueda helicoidal en su lugar. El tornillo sin fin no puede girar, así que la rueda tiene que subir por su rosca, como un engranaje que rueda sobre una cremallera. La corredera va con ella. Una vuelta completa de la rueda helicoidal mueve la corredera la longitud de su borde.",
    "Prueba a girar el tornillo sin fin, luego la rueda helicoidal, y fíjate cada vez en la corredera y en el diente rojo. Cuando la corredera llega al final del tornillo, el giro cambia de sentido."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La bancada, los dos postes que sujetan el tornillo sin fin, el volante de mano, las marcas de la bancada, las medidas y el número de dientes son inventados. Brown no dice qué pieza se mantiene quieta; aquí la corredera se sujeta cuando gira el tornillo sin fin, y el tornillo sin fin se sujeta cuando gira la rueda helicoidal. La rueda helicoidal tiene dientes rectos y lisos, como en el dibujo. Una de verdad tiene dientes inclinados y huecos.",
  values: { " turns": " vueltas" },
  text: "En este, la rotación del tornillo imprime un movimiento giratorio a la rueda, o la rotación de la rueda imprime un movimiento rectilíneo a la corredera. Se usa en los tornos de roscar y en los tornos de corredera."
});
