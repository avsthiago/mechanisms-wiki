M507.tr(145, {
  title: "Balancín, manivela y volante de inercia",
  lede: "Un balancín sube y baja, y mediante una cadena de varillas hace girar y girar una manivela y una rueda pesada. Una palanca corta sobre un poste pequeño mantiene la articulación de la cadena en un camino constante. Así un movimiento de balanceo se convierte en un giro suave.",
  alt: "Un volante de inercia grande de cuatro radios a la izquierda con un brazo de manivela corto en su cara. Una varilla larga va del pasador de la manivela hacia la derecha y termina en una articulación. Una palanca corta pivota sobre un poste pequeño a la derecha de esa articulación. Una varilla vertical sube desde la articulación hasta el extremo izquierdo de un balancín plano arriba, que pivota en su extremo derecho.",
  parts: {
    wheel: { name: "Volante de inercia y manivela", note: "Una rueda pesada de cuatro radios con un brazo corto, la manivela, en su cara. El peso de la rueda la mantiene girando con suavidad." },
    beam: { name: "Balancín", note: "Un brazo plano que se balancea hacia arriba y hacia abajo sobre un pivote en su extremo derecho. Su extremo izquierdo tira y empuja de la varilla vertical." },
    rods: { name: "Varillas", note: "Dos barras finas. Una cuelga del balancín. La otra une el pasador de la manivela con la misma articulación de abajo." },
    lever: { name: "Palanca y poste", note: "Una palanca corta que gira sobre un poste pequeño. Su extremo libre es la articulación donde se juntan las dos varillas, así que esa articulación solo puede oscilar en un arco pequeño." },
    joint: { name: "Articulación", note: "El pasador donde se juntan la palanca y las dos varillas. Fíjate en cómo oscila hacia arriba y hacia abajo por su arco." }
  },
  controls: { r: { label: "Brazo de la manivela", options: { "28": "Corto", "38": "Mediano", "48": "Largo" } } },
  readouts: { b: "Inclinación del balancín", l: "Inclinación de la palanca", w: "Volante de inercia" },
  how: [
    "El balancín se balancea. Su extremo izquierdo mueve una varilla fina hacia arriba y hacia abajo. La varilla mueve una articulación, y una barra larga de esa articulación tira del pasador de la manivela alrededor del eje de la rueda.",
    "La articulación también está sujeta por una palanca corta sobre un poste pequeño. La palanca hace que la articulación oscile en un arco pequeño, así que la barra larga siempre empuja la manivela en una dirección adecuada. La manivela da la vuelta entera, y la rueda pesada la lleva por los puntos duros.",
    "Prueba un brazo de manivela corto, luego el largo. Un brazo más largo hace que la articulación oscile más alto y que el balancín se balancee más. Fíjate en las lecturas de la inclinación."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown dibuja la palanca plana. Aquí se inclina un poco hacia arriba al principio para que las varillas puedan hacer girar la manivela dando la vuelta entera. El poste de la palanca, el poste del pivote del balancín, la base, el cojinete detrás de la rueda, el eje, los pasadores y todos los tamaños son inventados. Los brazos de manivela más cortos se añadieron para comparar.",
  text: "El movimiento curvilíneo alternativo del balancín da un movimiento giratorio continuo a la manivela y al volante de inercia. El pequeño soporte de la izquierda, al que está unido un extremo de la palanca con la que el balancín está conectado por la biela, tiene un movimiento rectilíneo alternativo horizontal."
});
