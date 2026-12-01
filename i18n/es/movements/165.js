M507.tr(165, {
  title: "Rueda ondulada y varilla",
  lede: "Una rueda con el borde inferior ondulado gira sobre un eje vertical. Un rodillo pequeño va bajo ese borde y sube y baja una barra vertical. Un giro se convierte en un movimiento recto de subida y bajada, y una varilla articulada lo sigue.",
  alt: "Una rueda ancha con forma de tambor cuelga de un eje vertical, con el borde inferior cortado en ondas redondeadas. Un rodillo pequeño descansa bajo el borde, con una barra vertical debajo. Una varilla en dos partes articuladas va desde el rodillo hasta un poste a la izquierda.",
  parts: {
    wheel: { name: "Rueda ondulada", note: "Un tambor en un eje vertical. El borde inferior está cortado en ondas, así que está más bajo en unos lugares y más alto en otros." },
    bar: { name: "Rodillo y barra", note: "Un resorte presiona el rodillo contra el borde ondulado. La barra vertical de debajo se desliza en una guía, así que solo puede subir y bajar." },
    rod: { name: "Varilla articulada", note: "Dos eslabones unidos en el medio. Un extremo está fijo al poste, el otro está sujeto al rodillo con una clavija. Se balancea al moverse la barra." },
    mark: { name: "Anillo marcador", note: "Un anillo en la barra. Fíjate en él: baja y sube una vez por cada onda que pasa por el rodillo." }
  },
  controls: { waves: { label: "Ondas en la rueda", options: { 4: "Pocas", 8: "Como en el dibujo", 12: "Muchas" } } },
  readouts: { trav: "Recorrido de la barra", vel: "Velocidad de la barra" },
  how: [
    "La rueda gira y el rodillo se queda en un lugar bajo su borde. Donde el borde se hunde, empuja el rodillo hacia abajo, y la barra baja con él. Donde el borde está alto, el resorte empuja el rodillo hacia arriba contra él.",
    "La barra solo puede deslizarse arriba y abajo en su guía, así que el rodillo sube y baja en línea recta. La varilla articulada está sujeta al rodillo con una clavija. Se pliega y se estira un poco en la articulación del medio y se balancea alrededor del poste. No mueve la barra. Solo la sigue.",
    "Cuenta las hendiduras que pasan por el rodillo en una vuelta: es el número de veces que la barra baja y sube. Prueba Pocas, Como en el dibujo y Muchas, y mira la lectura de la velocidad de la barra."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Las medidas, la forma de las ondas, el resorte que sostiene el rodillo arriba, la guía, el cojinete en la parte superior del eje, el poste, la placa trasera y la base son inventados. Brown no dice qué empuja el rodillo hacia arriba, así que se añadió un resorte. La altura de la barra se calcula con exactitud a partir del punto donde el rodillo redondo toca el borde ondulado. Las opciones Pocas y Muchas se añadieron para comparar.",
  values: {},
  text: "Movimiento circular convertido en movimiento rectilíneo. La rueda ondulada o leva del eje vertical comunica un movimiento rectilíneo a la barra vertical por medio de la varilla oscilante."
});
