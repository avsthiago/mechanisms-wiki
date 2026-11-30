M507.tr(326, {
  title: "Corredera guía para el vástago de un pistón",
  lede: "Un bloque se desliza arriba y abajo en una ranura alta cortada en el armazón de la máquina. Lleva el vástago del pistón, así que el vástago solo puede moverse en línea recta. Una biela de la manivela empuja el bloque, y el volante de inercia mantiene todo girando con suavidad.",
  alt: "Un armazón alto y cónico de máquina con una ranura por el medio. Un bloque se desliza en la ranura. Una biela une el bloque con una manivela en lo alto del armazón, y un gran volante de inercia está detrás.",
  parts: {
    crank: { name: "Volante y manivela", note: "Una rueda pesada en un eje, con un brazo corto y un pasador en el extremo de delante. El peso de la rueda mantiene la manivela girando de forma pareja." },
    rod: { name: "Biela", note: "Une el pasador de la manivela con la corredera. Se inclina hacia un lado y luego hacia el otro mientras la manivela gira." },
    slide: { name: "Corredera", note: "Un bloque que encaja en la ranura del armazón. La ranura le impide inclinarse, así que solo puede subir y bajar." },
    wrist: { name: "Pasador de la corredera", note: "Sujeta la biela a la corredera. Fíjate en cómo sube y baja en línea recta mientras el pasador de la manivela da vueltas." },
    piston: { name: "Vástago y pistón", note: "Baja desde la corredera atravesando la base hasta el cilindro. El vapor lo empuja y lo tira." }
  },
  controls: { r: { label: "Radio de la manivela", presets: { "14": "Corto", "24": "Medio", "34": "Largo" } } },
  closed: "Cilindro",
  readouts: { p: "Corredera", t: "Biela se inclina", s: "Carrera" },
  how: [
    "El pasador de la manivela da vueltas en un círculo. La biela lo une con la corredera, y la corredera solo puede subir y bajar. Así el pasador que gira empuja y tira de la corredera en línea recta.",
    "La biela nunca está del todo vertical. Se inclina hacia un lado y luego hacia el otro. Una biela inclinada empuja la corredera contra el lado de la ranura. La pared de la ranura está cepillada, plana y exacta, así que aguanta ese empujón y el vástago del pistón no se dobla.",
    "La corredera va más rápida cuando la manivela está horizontal y se detiene un momento arriba y abajo. Prueba un radio corto, luego uno largo. Fíjate en cuánto recorre la corredera y cuánto se inclina la biela. Elige Cerrado para ver el cilindro tal como se ve por fuera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown muestra solo el armazón, la ranura, la corredera, la manivela y el volante. El cilindro, su tapa, la base, el cojinete, el brazo de la manivela, la biela y todas las medidas son inventados. El cilindro está dibujado transparente para que se vea el pistón.",
  text: "Un medio sencillo de guiar o de obtener un movimiento paralelo del vástago del pistón de una máquina. La corredera, A, se mueve en la ranura vertical del armazón, que está cepillada hasta una superficie exacta, y es guiada por ella."
});
