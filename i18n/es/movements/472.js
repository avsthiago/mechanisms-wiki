M507.tr(472, {
  title: "Martillo de aire de Grimshaw",
  lede: "Un martillo pequeño movido por aire comprimido en lugar de vapor. Una bomba llena de aire el armazón hueco. Una válvula de corredera envía ese aire por turnos encima o debajo del pistón del martillo, así que el martillo sube y es empujado hacia abajo.",
  alt: "Un armazón curvo de hierro sobre una base. Un eje con una rueda recorre la parte superior. A la izquierda, una varilla del eje acciona una bomba de aire. A la derecha, un cilindro con una caja de válvula encima lleva un martillo sobre un yunque.",
  parts: {
    shaft: { name: "Eje motor", note: "Lo gira una correa en la rueda grande. Una manivela en su extremo acciona la bomba, y un pequeño disco descentrado cerca del otro extremo acciona la válvula." },
    ham: { name: "Pistón y martillo", note: "El pistón se desliza en el cilindro. La cabeza del martillo está en el extremo de su vástago." },
    valve: { name: "Válvula de corredera", note: "Un pequeño bloque en la caja de encima del cilindro. Mira cómo se desliza a izquierda y derecha. Decide qué lado del pistón recibe el aire." },
    cyl: { name: "Cilindro y caja de válvula", note: "Fijo al armazón. Está cortado por delante para que veas el pistón y el aire." },
    pump: { name: "Bomba de aire", note: "Empuja aire al armazón hueco, que lo guarda como un depósito." },
    link: { name: "Varillas de la válvula", note: "Llevan el vaivén arriba y abajo del disco descentrado alrededor de una esquina, para que la válvula se deslice de lado." }
  },
  speed: { label: "Velocidad del eje" },
  controls: { ps: { label: "Aire en el armazón", presets: { "2": "Poco", "3": "Medio", "4": "Mucho" } } },
  readouts: { hi: "Aire arriba", lo: "Aire abajo", bl: "Último golpe" },
  closed: "Cilindro y bomba",
  how: [
    "La bomba de la izquierda comprime aire dentro del armazón hueco. El armazón lo mantiene a un empuje constante, como un depósito. Encima del cilindro del martillo, una pequeña válvula se desliza de un lado a otro mientras gira el eje.",
    "Cuando la válvula se desliza en un sentido, el aire del armazón pasa bajo el pistón y levanta el martillo. El aire de arriba escapa por el tubo corto. Cuando se desliza de vuelta, el aire pasa arriba y empuja el martillo hacia abajo, mientras escapa el aire de abajo. El martillo cae más rápido que solo por su propio peso.",
    "Prueba poco aire, luego mucho aire. Con muy poco empuje el martillo apenas puede levantarse. Con más, sube rápido y cae mucho más fuerte. Elige Cerrado para ver el cilindro y la bomba como son por fuera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El cilindro y la bomba están cortados por delante. Las varillas de la válvula y la ménsula que gira su movimiento en una esquina, las ménsulas del eje, los tubos y todos los tamaños son inventados. El armazón se dibuja como una placa plana detrás de las piezas móviles. El aire del armazón llega a la caja de la válvula directamente por la parte trasera de la caja, y el yunque está algo más bajo que en el dibujo para que el martillo tenga sitio para oscilar. El movimiento se calcula a partir del empuje del aire a cada lado del pistón y del peso del martillo, ralentizado. Los puntos azules muestran el aire.",
  values: { " atm": " atm", " m/s": " m/s", "None yet": "Ninguno aún" },
  keep: ["atm"],
  text: "Martillo de aire comprimido de Grimshaw. La cabeza de este martillo está unida a un pistón, A, que trabaja en un cilindro, B, en el que se admite aire, como el vapor en una máquina de vapor, por encima y por debajo del pistón mediante una válvula de corredera en la parte superior. El aire se recibe de un depósito, C, en el armazón, alimentado por una bomba de aire, D, accionada por una manivela en el eje motor giratorio, E."
});
