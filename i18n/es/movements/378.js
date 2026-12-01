M507.tr(378, {
  title: "Sierra de péndulo",
  lede: "Un peso pesado en una varilla larga oscila de un lado a otro, como un columpio. Un cordón ata la varilla a una sierra, así que cada oscilación tira de la sierra. La sierra corta un tronco tumbado un poco más hondo en cada pasada.",
  alt: "Un soporte de tres patas sujeta una varilla larga que oscila con un peso pesado abajo. Un cordón va desde la varilla hasta una sierra de arco colgada en un armazón abierto. Dos cuerdas van desde la sierra por encima de dos ruedas pequeñas del armazón hasta dos pesos. Bajo la sierra hay un tronco redondo.",
  parts: {
    pend: { name: "Péndulo", note: "Una varilla que oscila desde lo alto de un soporte, con un bloque pesado cerca de abajo. Oscila a su propio ritmo constante." },
    saw: { name: "Sierra", note: "Una sierra de arco con un asa en cada extremo. Se desliza de un lado a otro, y se hunde a medida que el corte se hace más hondo. Fíjate en el asa roja." },
    rope: { name: "Cordón y cuerdas", note: "Un cordón une la varilla con la sierra. Dos cuerdas sujetan la sierra desde arriba y pasan por ruedas pequeñas hasta los pesos." },
    weight: { name: "Pesos", note: "Cuelgan de las cuerdas y mantienen la sierra sujeta con suavidad. Suben y bajan mientras la sierra se desliza." },
    log: { name: "Tronco", note: "El tronco que se corta. La ranura oscura muestra hasta dónde ha entrado la sierra." }
  },
  controls: { len: { label: "Dónde está el bloque en la varilla", presets: { "120": "Alto", "150": "En medio", "170": "Bajo" } } },
  readouts: { a: "Oscilación", n: "Pasadas", d: "Profundidad del corte" },
  how: [
    "La varilla oscila desde lo alto del soporte. Cuando oscila hacia la derecha, suelta el cordón. Cuando oscila hacia la izquierda, tira del cordón, y la sierra va con él hacia la izquierda. Los pesos de las cuerdas tiran de la sierra de vuelta.",
    "Un péndulo oscila a un ritmo que solo depende de lo largo que sea. Un péndulo más largo oscila más despacio. Un empujoncito en cada oscilación lo mantiene en marcha. Aquí el empujón ya está incluido, así que no hace falta una persona. Cada pasada deja que la sierra muerda un poco más hondo.",
    "Desliza el bloque hacia arriba por la varilla, luego hacia abajo, y cuenta las pasadas por minuto. Un bloque más arriba hace un péndulo más corto. Oscila más rápido, así que la sierra da más pasadas y el corte se profundiza antes."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La oscilación se calcula a partir del movimiento real de un péndulo, con un pequeño empujón en cada oscilación incluido en lugar de una persona. El soporte, el armazón, los pesos, los tamaños y la velocidad del corte se inventaron. El armazón es más simple que el dibujo, y la sierra cuelga de cuerdas sin un armazón guía alrededor.",
  values: { " a min": " por min" },
  text: "Sierra para cortar árboles por el movimiento de un péndulo, representada cortando un árbol tumbado."
});
