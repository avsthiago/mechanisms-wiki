M507.tr(265, {
  title: "Tambor cónico y rodillo deslizante",
  lede: "Un tambor de lados curvos e inclinados gira a velocidad constante. Un rodillo descansa sobre él y es movido por él. Desliza el rodillo hacia el extremo grande y gira más deprisa; hacia el extremo pequeño y gira más despacio.",
  alt: "Un tambor con forma de campana de trompeta, tumbado de lado y con el extremo grande a la izquierda, sobre un eje entre dos cojinetes. Un brazo largo e inclinado, articulado a la derecha, lleva una rueda que descansa sobre el tambor.",
  parts: {
    drum: { name: "Tambor", note: "Gira a velocidad constante. Sus lados se curvan hacia dentro, así que es ancho en un extremo y delgado en el otro. La franja roja muestra cómo gira." },
    roller: { name: "Rodillo", note: "Descansa sobre el tambor y es movido por él. Puede deslizarse por su brazo. Fíjate en la franja roja de su cara." },
    arm: { name: "Brazo", note: "Una varilla articulada a la derecha. El rodillo se desliza por ella y la hace girar. El brazo sube y baja para mantener el rodillo sobre el tambor." }
  },
  controls: { pos: { label: "Rodillo a lo largo del tambor", presets: { "0": "Extremo grande", "50": "Medio", "100": "Extremo pequeño" } } },
  readouts: { roll: "Rodillo", rad: "Radio del tambor" },
  viewLabels: { "3d": "Frente", side: "Extremo", top: "Arriba" },
  how: [
    "El tambor gira a velocidad constante. El rodillo descansa encima y es movido por él, como una rueda hace girar a otra rozándola. El brazo por el que se desliza está articulado a la derecha, así que puede subir y bajar siguiendo el contorno del tambor.",
    "En cada vuelta del tambor, la superficie bajo el rodillo recorre una vez el tambor entero. Cerca del extremo grande eso es un camino largo, y cerca del extremo pequeño, corto. El borde del rodillo tiene que recorrer la misma distancia, así que su velocidad sigue el tamaño del tambor en el punto donde lo toca.",
    "Desliza el rodillo del extremo grande al pequeño y fíjate en cómo baja la lectura de Rodillo. Prueba el medio, luego el extremo pequeño, y compara. Fíjate en cómo se inclina el brazo al moverse el rodillo."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown no muestra cómo se sujeta el rodillo ni cómo se mueve a lo largo; aquí se desliza por una varilla articulada en su extremo derecho, y el control lo mueve. El rodillo está algo redondeado en su borde para tocar el tambor curvo en un solo punto. Los cojinetes, la articulación y la base son inventados.",
  values: {},
  text: "Movimiento variable. Si el tambor cónico tiene un movimiento circular regular, y se hace que el rodillo de fricción se desplace a lo largo, se obtendrá un movimiento giratorio variable del rodillo de fricción."
});
