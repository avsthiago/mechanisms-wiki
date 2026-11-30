M507.tr(461, {
  title: "Canales oscilantes",
  lede: "Un armazón de tubos cuelga como un péndulo con su pie en el agua. Cada vaivén hace que el agua de dentro suba un escalón. Después de unos vaivenes sale por arriba, sin bomba y sin rueda.",
  alt: "Seis tubos horizontales apilados uno sobre otro, cada uno con una caja en su extremo derecho. Largos tubos inclinados los cruzan por detrás y unen las cajas en dos caminos en zigzag. Los extremos más bajos se sumergen en una poza y el agua cae desde un caño arriba a la izquierda.",
  parts: {
    pipe: { name: "Tubos", note: "Seis tubos horizontales y seis inclinados, unidos en dos caminos en zigzag. Se dibujan cortados para que veas el agua de dentro." },
    box: { name: "Cajas", note: "Hay una caja en cada esquina del zigzag. El agua espera aquí hasta que el siguiente tubo se inclina cuesta abajo." },
    flap: { name: "Válvulas de aleta", note: "Una pequeña puerta a la entrada de cada caja. El agua la empuja para entrar. Luego cae y se cierra, así que el agua no puede volver. Mira cómo se abren." },
    scoop: { name: "Cucharas", note: "Copas abiertas en los dos extremos de abajo. Cada una se sumerge en la poza, se llena y sale con el vaivén." },
    bar: { name: "Barra del péndulo", note: "La barra que lleva todos los tubos. Cuelga de un pasador y oscila de lado a lado." }
  },
  controls: { swing: { label: "Tamaño de la oscilación", presets: { "14": "Demasiado pequeña", "26": "Suficiente", "32": "Grande" } } },
  speed: { label: "Oscilaciones", unit: " por min" },
  readouts: { tilt: "Inclinación", out: "Agua subida" },
  how: [
    "Los tubos forman dos caminos en zigzag que suben desde la poza hasta arriba. Cuando el armazón cuelga quieto, todos los tubos tienen pendiente hacia arriba, así que el agua de dentro se queda donde está.",
    "Cuando el armazón oscila hacia un lado, los tubos horizontales se inclinan hacia la izquierda. El agua corre por ellos hasta las cajas de la izquierda. Cuando vuelve, los tubos inclinados se ponen cuesta abajo, y el agua sigue hasta las cajas de la derecha. Una aleta en cada caja impide que vuelva. Así, cada oscilación completa sube el agua dos tubos más.",
    "Prueba Demasiado pequeña. Los tubos nunca se inclinan más allá de la horizontal, así que no sube nada de agua. Luego prueba Grande y mira cómo se abren las aletas."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown muestra el armazón en un extremo de su vaivén, y el modelo empieza igual. El pasador del que cuelga, el soporte, las dos bandejas de recogida, la poza y el tamaño de la oscilación son inventados. Una mano tendría que empujar el armazón para mantenerlo oscilando, y eso no se muestra. Los tubos y las cajas están cortados por delante, y el agua se dibuja como puntos.",
  values: { " L": " L" },
  text: "Péndulos o canales oscilantes para elevar agua con sus movimientos pendulares. Las terminaciones de abajo son cucharas, y arriba tubos abiertos ; los ángulos intermedios están formados por cajas (y válvula de aleta), cada una conectada con dos ramas de tubo."
});
