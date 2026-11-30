M507.tr(138, {
  title: "Leva bajo una varilla",
  lede: "Una placa plana con tres puntas gira sobre su centro. Una varilla vertical descansa en su borde y se desliza hacia arriba y hacia abajo en dos guías. La varilla sube sobre cada punta y se hunde en cada hueco, así que una vuelta da tres subidas.",
  alt: "Una placa plana con tres lóbulos puntiagudos y huecos curvos entre ellos gira dentro de un disco redondo tenue. Una varilla vertical con el pie puntiagudo descansa en su borde de arriba. Dos bloques guía pequeños sobre un poste mantienen la varilla recta.",
  parts: {
    cam: { name: "Leva de tres puntas", note: "Una placa plana con tres puntas y un hueco entre cada par. Su borde es lo único que toca la varilla." },
    rod: { name: "Varilla", note: "Descansa sobre la leva por su propio peso. Dos guías la mantienen vertical, así que solo puede deslizarse hacia arriba y hacia abajo." },
    mark: { name: "Anillo marcador", note: "Un anillo en la varilla. Fíjate en él: sube y baja tres veces por cada vuelta de la leva." }
  },
  controls: { lift: { label: "Altura de las puntas", options: { "30": "Baja", "55": "Como en el dibujo", "80": "Alta" } } },
  readouts: { lift: "Subida de la varilla", vel: "Velocidad de la varilla" },
  how: [
    "Fíjate en el pie puntiagudo de la varilla. Al principio está en un hueco, donde el borde de la leva está más cerca del centro. Cuando la leva gira, el borde se aleja hacia una punta y empuja la varilla hacia arriba.",
    "Cuando la punta pasa bajo la varilla, la varilla está en su punto más alto. Luego el borde vuelve a bajar y la varilla se hunde. La subida es rápida cerca de las puntas y lenta en los huecos, así que la varilla se mueve a velocidad cambiante. Se detiene un instante arriba y abajo.",
    "Haz girar la leva una vuelta entera y cuenta las subidas: tres, una por cada punta. Prueba Baja, Como en el dibujo y Alta, y fíjate en la lectura de la subida."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Los tamaños, la curva del borde, el pie puntiagudo, las dos guías, el poste, la placa de atrás y la base son inventados. Brown dibuja las puntas igualmente espaciadas, y aquí también lo están. El disco tenue gira con la leva. Brown no dice qué mantiene la varilla abajo, así que solo la sujeta su peso. La altura de la varilla se calcula exactamente a partir del borde de la leva. La elección de la altura de las puntas se añadió para comparar.",
  text: "Al girar la leva de abajo se imparte un movimiento rectilíneo alternativo variable a la varilla que descansa sobre ella."
});
