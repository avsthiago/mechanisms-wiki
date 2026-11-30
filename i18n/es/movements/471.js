M507.tr(471, {
  title: "Martillo de aire de Hotchkiss",
  lede: "Una manivela mueve un cilindro arriba y abajo. El martillo cuelga de un pistón dentro de él, sujeto solo por aire atrapado. El aire actúa como un resorte, así que el martillo es lanzado hacia abajo con más fuerza de la que podría darle la manivela sola.",
  alt: "Un armazón alto y estrecho con la parte superior redondeada. Dentro, un cilindro corto se desliza arriba y abajo entre los lados, movido por una varilla desde una manivela de atrás. Una varilla de un pistón en el cilindro lleva una cabeza de martillo hacia abajo, sobre un yunque en la base.",
  parts: {
    crank: { name: "Manivela y eje", note: "La mueve la máquina. Acciona todo lo demás." },
    cyl: { name: "Cilindro", note: "Se desliza arriba y abajo entre los lados del armazón. Está cortado por delante para que veas el pistón y el aire." },
    ham: { name: "Pistón y martillo", note: "Nada lo ata al cilindro. Lo sostiene solo el aire de encima y de debajo del pistón. La cabeza del martillo está en el extremo de su vástago." },
    rod: { name: "Biela", note: "Une la manivela con la parte trasera del cilindro." },
    pin: { name: "Muñequilla de la manivela", note: "Mira cómo da la vuelta. Marca dónde está el cilindro, pero no dónde está el martillo." }
  },
  speed: { label: "Velocidad de la manivela" },
  readouts: { lo: "Aire abajo", hi: "Aire arriba", bl: "Último golpe" },
  closed: "Cilindro",
  how: [
    "La manivela sube y baja el cilindro. El martillo no está atado a él. Un pequeño agujero en medio de la pared del cilindro deja entrar aire, y el pistón lo cierra al deslizarse por delante.",
    "Cuando el cilindro sube, el aire bajo el pistón se comprime y levanta el martillo como un resorte. Cuando el cilindro baja rápido, el martillo se queda atrás, así que el aire sobre el pistón se comprime con fuerza. Justo después de que la manivela pase por abajo, ese aire se expande de golpe y lanza el martillo contra el yunque.",
    "Prueba una manivela lenta: el martillo solo va a remolque y cae suavemente. Luego prueba una rápida, y mira el aire sobre el pistón y la velocidad del golpe. Elige Cerrado para ver el cilindro como es por fuera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El cilindro está cortado por delante. El cojinete de atrás para el eje de la manivela, la base, el yunque y todos los tamaños son inventados. El movimiento se calcula a partir del peso del martillo y del empuje del aire a cada lado del pistón, comprimido como el aire en una bomba. Se ha ralentizado y el resorte de aire se ha ajustado a la velocidad lenta. Los puntos azules muestran el aire: más densos donde está comprimido.",
  values: { " atm": " atm", " m/s": " m/s", "None yet": "Ninguno aún" },
  keep: ["atm"],
  text: "Martillo atmosférico de Hotchkiss; obtiene la fuerza de su golpe del aire comprimido. La cabeza del martillo, C, está unida a un pistón ajustado a un cilindro, B, que está conectado por una varilla, D, con una manivela, A, en el eje motor giratorio. Cuando el cilindro asciende, el aire que entra por el agujero, e, se comprime bajo el pistón y levanta el martillo. Cuando el cilindro desciende, el aire que entra por el agujero, e, se comprime arriba y se almacena para producir el golpe mediante su expansión instantánea después de que la manivela y la biela pasen el punto muerto inferior."
});
