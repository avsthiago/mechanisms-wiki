M507.tr(327, {
  title: "Guía de rodillos para el vástago de un pistón",
  lede: "Dos ruedas pequeñas en la cruceta ruedan por barras rectas en vez de deslizarse. Mantienen el vástago del pistón en línea recta y rozan mucho menos que un bloque deslizante. Se usaba en máquinas pequeñas en Francia.",
  alt: "Una biela larga baja desde una manivela hasta una barra transversal con una rueda en cada extremo. Las ruedas ruedan entre dos barras verticales. Un vástago de pistón baja desde la barra transversal. Un gran volante de inercia está detrás.",
  parts: {
    crank: { name: "Volante y manivela", note: "Una rueda pesada en un eje, con un brazo corto y un pasador en su extremo de delante. El peso de la rueda mantiene la manivela girando de forma pareja." },
    rod: { name: "Biela", note: "Una varilla larga desde el pasador de la manivela hasta la cruceta. Se inclina un poco de un lado a otro." },
    head: { name: "Cruceta", note: "Una barra transversal fija al vástago del pistón, con una rueda en cada extremo. Solo puede subir y bajar." },
    rollers: { name: "Rodillos", note: "Dos ruedas que ruedan por las barras guía. La franja oscura de cada una muestra cómo gira. Giran en sentidos opuestos." },
    wrist: { name: "Pasador de la cruceta", note: "Sujeta la biela a la cruceta. Fíjate en cómo sube y baja en línea recta." },
    piston: { name: "Vástago y pistón", note: "Baja desde la cruceta atravesando la base hasta el cilindro." }
  },
  controls: { r: { label: "Radio de la manivela", presets: { "14": "Corto", "24": "Medio", "34": "Largo" } } },
  closed: "Cilindro",
  readouts: { p: "Cruceta", n: "Rodillos giraron", t: "Biela se inclina" },
  how: [
    "La cruceta tiene una rueda en cada extremo. Las dos ruedas corren entre dos barras rectas. Cuando la biela empuja la cruceta arriba y abajo, las ruedas ruedan por las barras.",
    "Una rueda que rueda no roza. La rueda de la izquierda rueda por su lado izquierdo y la rueda de la derecha por su lado derecho, así que giran en sentidos opuestos. La biela se inclina un poco, y las barras aguantan su empujón de lado.",
    "Las ruedas dan una vuelta cada vez que la cruceta recorre una distancia igual a la que hay alrededor del borde. Prueba un radio corto, luego uno largo. Fíjate en las franjas y en el número de vueltas. Elige Cerrado para ver el cilindro tal como se ve por fuera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown muestra la biela, la cruceta con sus rodillos y las barras. El volante está dibujado detrás. El armazón, la viga transversal, el cojinete, el brazo de la manivela, el cilindro con su tapa y todas las medidas son inventados. El cilindro es transparente para que se vea el pistón. Los rodillos giran justo a la velocidad necesaria para rodar sin resbalar.",
  values: { " turns": " vueltas" },
  text: "Se diferencia del 326 en que se han sustituido por rodillos las correderas de la cruceta, trabajando dichos rodillos contra barras guía rectas, A, A, unidas al armazón. Se usa para máquinas pequeñas en Francia."
});
