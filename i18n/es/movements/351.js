M507.tr(351, {
  title: "Mazo con piñón de dientes parciales",
  lede: "Un engranaje pequeño, llamado piñón, con dientes solo en parte de su borde, levanta una varilla vertical que tiene una fila de dientes. Cuando el último diente la suelta, la varilla cae por su propio peso y golpea la base. Luego el engranaje vuelve a girar y la levanta otra vez.",
  alt: "Una varilla vertical con una fila de dientes de engranaje en su lado derecho, sujeta por dos guías, con una pesada cabeza de seis lados en su pie sobre una base. A la derecha hay un engranaje con dientes solo en parte de su borde, que engrana con los dientes de la varilla.",
  parts: {
    gear: { name: "Engranaje motor", note: "Un piñón con dientes solo en parte de su borde. Gira todo el tiempo. Fíjate en la franja roja para contar sus vueltas." },
    rod: { name: "Varilla del mazo", note: "La varilla vertical con una fila de dientes, llamada cremallera. Se desliza arriba y abajo en dos guías. Fíjate en que sube despacio y cae rápido." },
    head: { name: "Cabeza del mazo", note: "El pie pesado de la varilla. Es la que golpea cuando cae la varilla." },
    anvil: { name: "Bloque base", note: "El bloque sobre el que cae la cabeza. No se mueve." }
  },
  controls: { k: { label: "Dientes del engranaje", options: { 3: "3 dientes", 5: "5 dientes", 7: "7 dientes" } } },
  readouts: { h: "Varilla levantada", n: "Golpes" },
  how: [
    "El engranaje gira de forma pareja. Mientras sus dientes pasan junto a la varilla, se enganchan en los dientes de la varilla y la empujan hacia arriba. La varilla sube a la misma velocidad que el borde del engranaje.",
    "Luego el último diente la suelta. La parte lisa del borde no puede sujetar la varilla, así que nada la mantiene arriba. Cae por su propio peso y la cabeza golpea la base. Descansa allí hasta que el primer diente vuelve a llegar y cae en el mismo hueco.",
    "Cuantos más dientes tiene el engranaje, más sube la varilla y más fuerte es el golpe. Prueba 3 dientes, luego 7, y mira cuánto cae la varilla."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Las dos guías, la placa trasera, la base y los tamaños son inventados. La cabeza se muestra de seis lados como en el dibujo. La varilla cae solo por su propio peso, como en el libro, sin resorte. La opción de 3 o 5 dientes se añadió para comparar.",
  text: "Mazo. Caídas percusivas verticales obtenidas de un eje horizontal giratorio. El piñón dentado mutilado actúa sobre la cremallera para levantar la varilla hasta que sus dientes dejan la cremallera y permiten que la varilla caiga."
});
