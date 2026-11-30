M507.tr(421, {
  title: "Máquina de tronco",
  lede: "Una máquina de barco que cabe en un espacio bajo. Un tubo ancho, llamado tronco, está fijado al pistón y sale deslizándose por la parte de arriba del cilindro. La biela que va hasta la manivela baja por dentro del tronco y se une directamente al pistón, así que no hace falta un vástago largo.",
  alt: "Un cilindro de vapor cortado por la mitad. Un pistón lleva un tubo ancho que sobresale por la parte de arriba del cilindro. Una biela va desde un pasador del pistón, hacia arriba por dentro del tubo, hasta una manivela situada más arriba.",
  parts: {
    cyl: { name: "Cilindro", note: "Cortado por delante para que veas el interior. El tronco se desliza por un anillo ajustado en la tapa, llamado prensaestopas, que retiene el vapor." },
    piston: { name: "Pistón y tronco", note: "El pistón y el tubo ancho que tiene encima son una sola pieza. Suben y bajan juntos." },
    rod: { name: "Biela", note: "Unida al pistón en el fondo del tronco. Se inclina dentro del tronco mientras gira la manivela." },
    crank: { name: "Manivela y eje", note: "Un brazo en el eje que gira arriba. Convierte el empuje del pistón hacia arriba y hacia abajo en un giro." },
    pin: { name: "Muñequilla", note: "Donde la biela se une a la manivela. Fíjate cómo da vueltas en círculo." }
  },
  controls: { tw: { label: "Anchura del tronco", presets: { 30: "Estrecho", 35: "Como en el dibujo", 46: "Ancho" } } },
  readouts: { st: "Entra vapor por", ar: "Área de arriba" },
  closed: "Cilindro",
  how: [
    "Fíjate en el pistón. Se desliza hacia arriba y hacia abajo, y el tronco se desliza con él por la parte de arriba del cilindro. La biela que va dentro del tronco se inclina hacia un lado y luego hacia el otro, y hace girar la manivela de arriba.",
    "El vapor empuja los dos lados del pistón, uno después del otro. Por debajo, empuja todo el pistón. Por arriba, el tronco tapa el centro, así que el vapor solo empuja el anillo que lo rodea. Para igualar las fuerzas, primero entra por arriba vapor nuevo y fuerte. Después pasa al espacio más grande de abajo, donde se expande y empuja otra vez.",
    "Prueba un tronco estrecho, luego uno ancho. Mira cuánto queda de la parte superior del pistón para que el vapor la empuje. Elige Cerrado para ver la máquina como se ve por fuera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La mitad delantera del cilindro, del pistón y del tronco está cortada para que se vea el interior. La base, el soporte que sujeta el eje de la manivela, la forma de la manivela y todas las medidas son inventados. Los tubos y las válvulas del vapor no están; los puntos azules muestran el vapor. Los puntos oscuros son vapor nuevo que empuja, y los claros son vapor usado que sale.",
  values: { "Top": "Arriba", "Bottom": "Abajo" },
  text: "Máquina de tronco usada en barcos. El pistón lleva fijado un tronco, en cuyo extremo inferior la biela está conectada directamente al pistón. El tronco funciona a través de un prensaestopas en la tapa del cilindro. El área efectiva de la cara superior del pistón queda muy reducida por el tronco. Para igualar la fuerza en ambos lados del pistón, se ha usado primero vapor de alta presión en la cara superior y después se ha descargado y aprovechado por expansión en la parte del cilindro situada debajo."
});
