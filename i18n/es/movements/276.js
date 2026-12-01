M507.tr(276, {
  title: "Leva de anchura constante",
  lede: "Una leva de tres lóbulos gira sobre un eje. Dos clavijas de una barra la tocan, una a cada lado. La leva mide lo mismo de lado a lado por su centro en todas las direcciones, así que las dos clavijas siguen tocándola y la barra se desliza de un lado a otro.",
  alt: "Una leva de tres lóbulos sobre un eje. Una barra horizontal detrás tiene una clavija pequeña a cada lado de la leva, a la altura del eje. Cuando la leva gira, la barra se desliza a izquierda y derecha.",
  parts: {
    cam: { name: "Leva", note: "Una forma redondeada de tres brazos. Medida en línea recta por su centro, tiene el mismo tamaño en todas las direcciones." },
    bar: { name: "Barra", note: "Se desliza en horizontal por dos guías. El eje pasa por una ranura de la barra." },
    face: { name: "Clavijas", note: "Dos clavijas pequeñas fijadas a la barra, una a cada lado de la leva. Fíjate en que la leva nunca se separa de ninguna de las dos." }
  },
  controls: { r: { label: "Lóbulos", options: { "20": "Poco marcados", "33": "Como en el dibujo", "42": "Muy marcados" } } },
  readouts: { x: "Barra", s: "Recorrido" },
  how: [
    "La leva gira sobre un eje fijo. Las dos clavijas de la barra están siempre a la misma distancia una de otra. Medida en línea recta por el centro de la leva, en cualquier dirección, la leva tiene ese mismo tamaño. Así que las dos clavijas siguen tocándola.",
    "Cuando un lóbulo apunta a una clavija, la otra clavija toca la cintura del lado opuesto. La barra es empujada hacia el lóbulo. La barra se desliza de un lado a otro tres veces por cada vuelta de la leva.",
    "Prueba las tres profundidades de lóbulo. Con lóbulos más marcados, la barra se desliza más lejos. Las clavijas siguen tocando la leva en todo momento."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La forma es un contorno de tres lóbulos cuyo tamaño por el centro es el mismo en todas las direcciones, así que las clavijas pueden tocarlo con exactitud. Las clavijas son pequeñas para que quepan en las cinturas. La ranura para el eje, la placa trasera, las guías y la longitud de la barra son inventadas. Las opciones de lóbulos cambian lo marcados que son.",
  values: {},
  text: "El movimiento giratorio continuo de la leva da un movimiento rectilíneo alternativo a la barra. La leva tiene el mismo diámetro en todas las direcciones medido por su centro."
});
