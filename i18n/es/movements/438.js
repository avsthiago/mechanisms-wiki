M507.tr(438, {
  title: "Molino de Barker",
  lede: "El agua que se vierte en un embudo baja por un eje hueco y vertical y sale por los extremos de unos brazos doblados. Mientras los chorros salen hacia un lado, todo el eje es empujado hacia el otro y gira. Convierte el agua que cae desde cierta altura en un eje que gira.",
  alt: "Un eje hueco y vertical con un embudo arriba y cuatro brazos doblados cerca del fondo, apoyado sobre un bloque. Una escuadra de una pared lo mantiene firme. El agua cae en el embudo y sale rociada por los extremos de los brazos.",
  parts: {
    funnel: { name: "Embudo", note: "Recoge el agua y la manda hacia abajo por el eje. Gira con el eje." },
    shaft: { name: "Eje hueco", note: "Un tubo vertical que se apoya en una punta abajo, así que gira con facilidad. Fíjate en la franja roja para ver cómo gira." },
    arms: { name: "Brazos doblados", note: "Tubos que llevan el agua hacia los lados. Cada uno termina en un codo que hace que el chorro salga siguiendo el círculo, no recto hacia fuera." }
  },
  controls: { flow: { label: "Agua vertida", presets: { 1: "Un hilo", 3: "Constante", 5: "A tope" } } },
  readouts: { q: "Agua", w: "Eje" },
  how: [
    "El agua que se vierte en el embudo cae por el eje hueco y llega a cuatro brazos. Al final de cada brazo el tubo se dobla, así que el agua sale rociada de lado siguiendo el círculo.",
    "El agua es empujada hacia un lado, así que empuja hacia atrás el brazo hacia el otro. Eso se llama reacción. Cada uno de los cuatro brazos es empujado en sentido contrario a su chorro, y el eje gira sobre su punta.",
    "Más agua significa chorros más fuertes y un giro más rápido. Prueba un hilo, luego un vertido a tope, y compara con qué rapidez da vueltas la franja roja."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La pared, su escuadra, el bloque bajo el eje y el canal son inventados para que el molino se sostenga. Las gotas de agua son puntos sencillos que caen por su propio peso. El modo en que el eje se acelera está simplificado: el empuje de los chorros se equilibra con un pequeño roce.",
  values: { " L/min": " L/min" },
  text: "Molino de Barker o de reacción. El movimiento rotativo del eje hueco central se obtiene por la reacción del agua que escapa por los extremos de sus brazos, y la rotación tiene sentido contrario al del escape."
});
