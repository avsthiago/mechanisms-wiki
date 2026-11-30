M507.tr(330, {
  title: "Biela en horquilla",
  lede: "El vástago del pistón se hace más largo, y su extremo de arriba se desliza en una guía fija sobre la cruceta. La guía mantiene el vástago recto. La biela se divide en una horquilla en su extremo de abajo, para que el vástago del pistón pase entre sus dos patas.",
  alt: "Un vástago de pistón vertical sube desde un cilindro atravesando una guía fija. Una biela, que viene de una manivela pequeña en un eje lateral, termina en una horquilla cuyas dos patas van a cada lado del vástago del pistón.",
  parts: {
    crank: { name: "Manivela", note: "Una placa en el extremo del eje con un pasador cerca del borde. El pasador da vueltas en un círculo." },
    rod: { name: "Biela en horquilla", note: "Una barra arriba. Abajo se divide en dos patas que van a cada lado del vástago del pistón." },
    head: { name: "Cruceta", note: "Un bloque pequeño en el vástago del pistón. Un pasador que lo atraviesa sujeta las dos patas de la horquilla." },
    pistonrod: { name: "Vástago del pistón", note: "Va desde el pistón hacia arriba atravesando la guía. Fíjate en cómo se mantiene vertical mientras la biela en horquilla de arriba oscila." },
    piston: { name: "Pistón", note: "Un disco dentro del cilindro. El vapor lo empuja arriba y abajo." }
  },
  controls: { r: { label: "Radio de la manivela", presets: { "14": "Corto", "26": "Medio", "36": "Largo" } } },
  closed: "Cilindro",
  readouts: { p: "Vástago del pistón", t: "Horquilla se inclina", s: "Carrera" },
  how: [
    "El pasador de la manivela da vueltas y tira de la biela en horquilla arriba y abajo. La biela también oscila de un lado a otro, hacia ti y alejándose de ti. Si no se corrigiera, esa oscilación empujaría el vástago del pistón hacia los lados.",
    "El vástago del pistón pasa por una guía fija al armazón, sobre la horquilla. La guía mantiene la parte de arriba del vástago alineada con el cilindro, así que el vástago solo puede subir y bajar. Las dos patas de la horquilla pasan a cada lado de la guía, así que nada se toca.",
    "Prueba un radio corto, luego uno largo. Con el radio largo la horquilla oscila más lejos, pero el vástago del pistón se mantiene vertical. Elige Cerrado para ver el cilindro tal como se ve por fuera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La manivela gira a lo ancho de la imagen, así que la biela oscila acercándose y alejándose de ti. Brown también muestra un cilindro colgando a la derecha; aquí no hace nada y no está. El cilindro, su tapa, la base, el brazo que sostiene la guía y todas las medidas son inventados. El brazo pasa por detrás de la horquilla para que las patas puedan oscilar sin tocarlo. El cilindro es transparente para que se vea el pistón.",
  text: "El vástago del pistón está prolongado y trabaja en una guía, A, que está en línea con el centro del cilindro. La parte de abajo de la biela está en horquilla para permitir que la parte de arriba del vástago del pistón pase entre las patas."
});
