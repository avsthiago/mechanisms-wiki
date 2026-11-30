M507.tr(337, {
  title: "Movimiento paralelo con barra corta",
  lede: "El extremo de un balancín que oscila se mueve en una curva, pero un vástago de pistón debe subir y bajar en línea recta. Una barra corta colgante y una barra de radio lateral enderezan casi del todo la curva. El vástago del pistón cuelga cerca de la parte media de la barra corta.",
  alt: "Un balancín largo y cónico articulado a la derecha, con su extremo izquierdo oscilando arriba y abajo. Una barra corta amarilla cuelga del extremo del balancín. Su extremo inferior lo sujeta una barra larga naranja articulada sobre un poste a la izquierda. Un vástago rojo de pistón cuelga de la parte media de la barra corta hacia un cilindro transparente, y una línea oscura muestra el camino de su extremo superior.",
  parts: {
    beam: { name: "Balancín", note: "Oscila arriba y abajo en torno a su articulación, a la derecha. Su extremo se mueve en una curva que se dobla hacia la derecha." },
    link: { name: "Barra corta", note: "Cuelga del extremo del balancín. Se inclina un poco de un lado a otro al oscilar el balancín." },
    radius: { name: "Barra de radio", note: "Gira en torno a un pasador fijo a la izquierda. Sujeta el extremo inferior de la barra corta y su extremo se mueve en una curva que se dobla hacia la izquierda." },
    piston: { name: "Vástago del pistón", note: "Cuelga de la parte media de la barra corta y baja hacia el cilindro. Fíjate en su extremo superior: la línea oscura es su camino." }
  },
  controls: { amp: { label: "Oscilación del balancín", presets: { 8: "Pequeña", 14: "Normal", 20: "Grande" } } },
  readouts: { off: "Desvío", y: "Pistón" },
  closed: "Cilindro",
  how: [
    "El extremo del balancín se mueve en una curva. En lo alto y en lo bajo de su oscilación se mueve hacia la derecha. La barra de radio también se mueve en una curva. En los extremos de su oscilación se mueve hacia la izquierda.",
    "La barra corta une los dos extremos. Su parte superior es tirada hacia la derecha y su parte inferior hacia la izquierda, más o menos en la misma medida. Así, un punto cerca de su parte media casi no se mueve hacia los lados. Ahí cuelga el vástago del pistón, que sube y baja en una línea casi recta.",
    "La línea solo es casi recta. Mira la lectura Desvío. Prueba Pequeña, luego Grande, y mira cómo el camino oscuro se abre en un delgado ocho. Elige Cerrado para ver el cilindro tal como se ve por fuera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown solo muestra el extremo del balancín y las barras. El cilindro, el pistón, los postes y cojinetes, el suelo y todos los tamaños son inventados. El balancín oscila de un lado a otro como si lo moviera una manivela en su extremo lejano, que se quitó. El vástago del pistón está fijado un poco por encima de la parte media de la barra corta, en el punto que da la línea más recta para estas longitudes de barra.",
  text: "Movimiento paralelo en el que la barra de radio está conectada con el extremo inferior de una barra corta vibrante, cuyo extremo superior está conectado con el balancín, y a cuyo centro está conectado el vástago del pistón."
});
