M507.tr(155, {
  title: "Uña en una palanca acodada",
  lede: "Una varilla sube y baja, y una rueda de trinquete gira a pequeños pasos. Una palanca doblada en una esquina, llamada palanca acodada, se balancea de un lado a otro y lleva una uña que empuja los dientes. Si pones la uña en el otro lado, la rueda gira en el otro sentido.",
  alt: "Una rueda de trinquete grande con dientes cuadrados. Una palanca acodada gira sobre el centro de la rueda. Una varilla baja desde arriba hasta el extremo de su brazo derecho. Una uña cuelga del brazo superior y descansa en un hueco entre dos dientes.",
  parts: {
    rod: { name: "Manivela y biela", note: "Una manivela pequeña arriba mueve la varilla hacia arriba y hacia abajo. La varilla balancea la palanca acodada." },
    lever: { name: "Palanca acodada", note: "Una palanca doblada en una esquina, que gira suelta sobre el eje de la rueda. La varilla tira de un brazo y el otro brazo lleva la uña." },
    cog: { name: "Rueda de trinquete", note: "La rueda que se mueve. Sus dientes son iguales por los dos lados. Fíjate en la marca roja para ver hacia dónde va." },
    click: { name: "Uña", note: "Un brazo pequeño colgado de la palanca, llamado uña. En un vaivén empuja un diente y en el otro se desliza sobre los dientes." }
  },
  controls: { dir: { label: "Uña en el lado", options: { fwd: "Derecho", back: "Izquierdo" } } },
  readouts: { rod: "Varilla", cog: "Rueda" },
  speed: { label: "Velocidad de la manivela", unit: " rpm" },
  how: [
    "La manivela de arriba mueve la varilla hacia arriba y hacia abajo. La varilla tira del extremo de la palanca acodada, así que la palanca se balancea un poco hacia un lado y luego vuelve. La uña cuelga del otro brazo de la palanca y se balancea con ella.",
    "En un vaivén, la uña engancha el lado de un diente y empuja la rueda. En el otro vaivén, sube deslizándose por el otro lado del diente y cae en el hueco siguiente. Mientras eso ocurre, la rueda se queda quieta, así que avanza a pasos.",
    "Para girar la rueda en el otro sentido, pon la uña en el otro lado. Entonces engancha el otro lado de los dientes. Prueba Derecho, luego Izquierdo, y fíjate en la marca roja. Las cepilladoras usan esto para avanzar la pieza un poco cada vez."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown muestra la varilla cortada arriba, así que se añadió una manivela pequeña para moverla. La placa, la base, las clavijas, las medidas y el número de dientes son inventados. La forma de la uña también es inventada: una barra corta con un dedo que apunta al centro de la rueda. El lado del dedo que mira a la clavija es inclinado, para que pueda deslizarse sobre los dientes. Cuando la uña se pasa al otro lado, la máquina espera.",
  values: { " tooth": " diente", " teeth": " dientes" },
  text: "Movimiento rectilíneo alternativo convertido en movimiento circular intermitente mediante la uña unida a la palanca en codo y que actúa sobre la rueda dentada. Se da movimiento a la rueda en cualquiera de los dos sentidos según el lado en que trabaje la uña. Esto se usa para dar el movimiento de avance a las cepilladoras y otras herramientas."
});
