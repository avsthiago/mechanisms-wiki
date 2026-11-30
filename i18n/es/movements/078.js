M507.tr(78, {
  title: "Palanca con dos uñas, segunda forma",
  lede: "Un mango en lo alto de un soporte sube y baja. Dos brazos con gancho cuelgan de él y tiran de los dientes de una rueda. Uno tira cuando el mango baja y el otro cuando sube, así que la rueda sigue girando en un sentido.",
  alt: "Un soporte con forma de letra A sostiene una rueda grande con dientes inclinados. Una palanca corta se mece sobre un pasador en lo alto del soporte, con un mango largo a la derecha. Dos brazos con gancho cuelgan de los extremos de la palanca y enganchan los dientes, uno en el lado izquierdo de la rueda y otro cerca de la parte de arriba.",
  parts: {
    lever: { name: "Palanca y mango", note: "Se mece sobre un pasador en lo alto del soporte. Cuando el mango baja, el extremo izquierdo de la palanca sube." },
    wheel: { name: "Rueda de trinquete", note: "Una rueda con dientes inclinados, llamada trinquete. Fíjate en la franja roja para ver que solo gira en un sentido." },
    pawl: { name: "Uñas", note: "Dos brazos con gancho, llamados uñas. Cada uno tira de un diente en un recorrido y resbala hacia atrás sobre los dientes en el siguiente. La que tira se pone roja." }
  },
  controls: { swing: { label: "Vaivén del mango", presets: { "30": "Pequeño", "55": "Amplio" } } },
  speed: { label: "Velocidad del balanceo", unit: " por min" },
  readouts: { lev: "Mango", turns: "Rueda" },
  how: [
    "Empuja el mango hacia abajo y la palanca se inclina sobre su pasador. Su extremo izquierdo sube, y el extremo derecho, cerca del pasador, baja. Levanta el mango y ocurre lo contrario.",
    "Cada extremo de la palanca lleva un brazo con gancho, llamado uña. Su gancho queda detrás de un diente. La uña de la izquierda tira de un diente hacia arriba por el lado izquierdo cuando el mango baja. La uña de arriba tira de un diente por la parte alta cuando el mango sube. Los dos tirones hacen girar la rueda en el mismo sentido. Mientras una uña tira, la otra resbala hacia atrás sobre los dientes inclinados y encaja en un hueco nuevo.",
    "La uña que tira se pone roja. La uña de la izquierda cuelga casi recta hacia abajo, así que tira más lejos que la de arriba. Prueba Pequeño. La uña de arriba nunca resbala hacia atrás lo bastante para enganchar un diente, así que la rueda espera en el recorrido hacia arriba. Luego prueba Amplio y mira cómo las dos uñas se reparten el trabajo."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown muestra un lado del soporte. Se añadieron un segundo lado detrás de la rueda y una base para sujetar el eje. La rueda se hizo ancha para que las dos uñas puedan ir una junto a otra y cruzarse. La forma de los ganchos, el número de dientes y todos los tamaños son inventados. En una máquina real, un resorte ligero mantendría cada gancho contra los dientes.",
  values: { " turns": " vueltas" },
  text: "Una modificación de la 77."
});
