M507.tr(77, {
  title: "Palanca con dos uñas",
  lede: "Una palanca se mece de un lado a otro junto a una rueda con un anillo de clavijas. Dos varillas cuelgan de la palanca y empujan las clavijas. Una empuja en cada vaivén, así que la rueda sigue girando en el mismo sentido casi todo el tiempo.",
  alt: "Una rueda con cuatro radios y un anillo de clavijas cortas cerca del borde. A su derecha hay una palanca vertical que gira sobre un pasador cerca de su centro. Dos varillas van de la palanca a la rueda, una desde arriba del pasador y otra desde abajo, y cada una termina en una punta con gancho entre las clavijas.",
  parts: {
    lever: { name: "Palanca", note: "Se mece de un lado a otro sobre un pasador. Una varilla está unida encima del pasador y otra debajo, así que sus extremos se mueven en sentidos opuestos." },
    wheel: { name: "Rueda con clavijas", note: "Gira sobre su propio eje. Un anillo de clavijas cortas sobresale de su cara. Fíjate en el radio rojo para ver que solo va en un sentido." },
    pawl: { name: "Uñas", note: "Dos varillas con la punta en gancho, llamadas uñas. Cada punta empuja una clavija en un vaivén y resbala hacia atrás sobre las clavijas en el siguiente. La que empuja se pone roja." }
  },
  controls: { swing: { label: "Vaivén de la palanca", presets: { "15": "Mínimo", "40": "Medio", "60": "Amplio" } } },
  speed: { label: "Velocidad del balanceo", unit: " por min" },
  readouts: { lev: "Palanca", turns: "Rueda" },
  how: [
    "La palanca se mece de un lado a otro sobre su pasador. La varilla de arriba está unida encima del pasador y la de abajo, debajo. Así, cuando una varilla se mueve a la izquierda, la otra se mueve a la derecha.",
    "Cada varilla termina en una punta con gancho que descansa entre las clavijas. Un resorte ligero la mantiene hacia abajo. Cuando una varilla se mueve a la izquierda, la cara plana de su punta empuja una clavija y hace girar la rueda. Cuando se mueve a la derecha, la parte trasera inclinada de su punta sube por encima de las clavijas de detrás y cae en el siguiente hueco. Mientras una varilla resbala hacia atrás, la otra empuja. Así la rueda gira en los dos vaivenes, con solo una pausa corta cada vez que la palanca cambia de dirección.",
    "La varilla que empuja se pone roja. Prueba Mínimo. Las puntas ya no resbalan hacia atrás más allá de una clavija, así que la rueda apenas se mueve. Luego prueba Amplio y mira cómo funciona casi sin parar."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown no muestra cómo las varillas enganchan la rueda. Aquí los círculos de su dibujo son clavijas cortas, y cada varilla termina en una punta con gancho que cae entre ellas. El anillo elevado en el que se apoyan las puntas, los resortes, la placa y la base, el número de clavijas y todos los tamaños son inventados.",
  values: { " turns": " vueltas" },
  text: "La vibración de la palanca, C, sobre el centro o punto de apoyo, A, produce un movimiento rotatorio de la rueda, B, por medio de las dos uñas, que actúan alternativamente. Este es casi un movimiento continuo."
});
