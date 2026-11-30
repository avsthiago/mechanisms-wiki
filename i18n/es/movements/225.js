M507.tr(225, {
  title: "Rueda de trinquete y uña oscilante",
  lede: "Una columna alta se balancea de un lado a otro sobre un pasador en su pie. Una barra larga cuelga de su extremo superior y descansa sobre una rueda dentada. Cada vez que la columna se balancea hacia atrás, la barra arrastra la rueda un poco, y así el balanceo se convierte en giro en un solo sentido.",
  alt: "Una rueda dentada con dientes inclinados a la izquierda. A la derecha, una columna vertical se apoya en un pasador en un pequeño bloque en el suelo. Una barra larga, algo curvada, está articulada a lo alto de la columna y llega hacia la izquierda sobre la rueda. Su extremo puntiagudo descansa en un hueco entre dos dientes en lo alto de la rueda.",
  parts: {
    wheel: { name: "Rueda de trinquete", note: "Una rueda con dientes inclinados, llamada trinquete. Es arrastrada paso a paso. Fíjate en la marca roja de su cara." },
    post: { name: "Columna oscilante", note: "Un brazo vertical que gira sobre un pasador en su pie. Se balancea de un lado a otro y lleva la barra en lo alto." },
    pawl: { name: "Uña", note: "La barra larga articulada a lo alto de la columna, llamada uña. Su extremo puntiagudo engancha un diente y lo arrastra. Fíjate en la punta." }
  },
  controls: { swing: { label: "Balanceo de la columna", unit: "°", presets: { 3: "Pequeño", 8: "Medio", 13: "Grande" } } },
  speed: { label: "Balanceos", unit: " por min" },
  readouts: { post: "Columna", wheel: "Rueda", teeth: "Avance" },
  how: [
    "La columna gira sobre un pasador en su pie y se balancea de un lado a otro. La barra larga, llamada uña, está articulada a su extremo superior. Su propio peso mantiene su extremo puntiagudo apoyado en los dientes de la rueda.",
    "Cuando la columna se balancea hacia la rueda, la punta sube por la pendiente larga de un diente. Pasa por encima y cae en el siguiente hueco. Cuando la columna se balancea hacia atrás, la punta engancha el lado empinado de ese diente y arrastra la rueda con ella. Así la rueda gira solo en un sentido, a pasos.",
    "Prueba Pequeño. La punta sube por la pendiente y vuelve al mismo hueco, y la rueda no se mueve. Luego prueba Medio y después Grande, y cuenta los dientes que avanza la rueda en cada balanceo."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown no muestra qué balancea la columna, así que aquí simplemente se balancea sola. El soporte detrás de la rueda, el suelo, los tamaños y el número de dientes están inventados. Una rueda real necesitaría una segunda uña o un poco de roce en su eje para no retroceder. Aquí simplemente se queda donde la deja la uña.",
  values: { " tooth": " diente", " teeth": " dientes" },
  text: "Movimiento circular intermitente de la rueda de trinquete a partir del movimiento vibratorio del brazo que lleva una uña."
});
