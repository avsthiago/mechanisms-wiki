M507.tr(121, {
  title: "Uña y rueda de trinquete",
  lede: "Una varilla sube y baja, y una rueda de trinquete gira a pequeños pasos. Un dedo del disco que se balancea, llamado uña, empuja los dientes. Cambia la uña de lado y la rueda gira al revés.",
  alt: "Un disco redondo grande con una rueda de trinquete en el mismo centro. Una varilla baja desde arriba hasta un pasador en el lado derecho del disco. Un dedo articulado en la parte de arriba del disco descansa en el hueco entre dos dientes.",
  parts: {
    rod: { name: "Manivela y biela", note: "Una manivela pequeña, arriba, mueve la varilla hacia arriba y hacia abajo. La varilla hace que el disco grande se balancee de un lado a otro." },
    disc: { name: "Disco oscilante", note: "Un disco grande que gira suelto sobre el eje de la rueda de trinquete. Solo se balancea un trecho corto cada vez, y lleva la uña." },
    cog: { name: "Rueda de trinquete", note: "La rueda que se hace girar. Sus dientes son iguales por los dos lados. Fíjate en el diente rojo para ver hacia dónde va." },
    click: { name: "Uña", note: "Un dedo en el disco. Empuja un diente en una oscilación y resbala sobre los dientes en la otra." }
  },
  controls: { dir: { label: "Uña puesta hacia", options: { fwd: "Adelante", back: "Atrás" } } },
  readouts: { rod: "Varilla", cog: "Rueda de trinquete" },
  speed: { label: "Velocidad de la manivela" },
  how: [
    "La manivela de arriba mueve la varilla hacia arriba y hacia abajo. La varilla balancea el disco grande un trecho corto hacia la izquierda y luego otra vez hacia la derecha. La uña está fija al disco, así que se balancea con él.",
    "En una oscilación, la uña se apoya en el lado de un diente y empuja la rueda de trinquete un diente. En la otra, resbala por el otro lado del diente y cae en el hueco siguiente. Mientras tanto la rueda se queda quieta, así que avanza a pasos.",
    "Para hacer girar la rueda al revés, cambia la uña de lado. Entonces se apoya en el otro lado de los dientes. Prueba Adelante, luego Atrás, y fíjate en el diente rojo. Las cepilladoras usan esto para avanzar la pieza poco a poco."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown muestra la varilla cortada por arriba, así que se añadió una manivela pequeña para moverla. El extremo de la varilla se dibujó como un simple ojal. La placa, la base, los pasadores, los tamaños y el número de dientes son inventados. La uña es un dedo recto en lugar de la curva de Brown. Mientras se cambia de lado, la máquina espera.",
  values: { " tooth": " diente", " teeth": " dientes" },
  text: "El movimiento rectilíneo alternativo de la varilla unida a la rueda-disco produce un movimiento giratorio intermitente de la rueda dentada por medio de la uña unida a la rueda-disco. Este movimiento, que es reversible cambiando la uña de lado, se usa para el avance de las cepilladoras y de otras herramientas."
});
