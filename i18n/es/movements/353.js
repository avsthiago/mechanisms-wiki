M507.tr(353, {
  title: "Martillo de báscula como palanca de primer género",
  lede: "Una rueda con levas puntiagudas gira junto al extremo corto de una palanca larga. Cada leva empuja el extremo corto hacia abajo, así que la pesada cabeza del martillo, en el otro extremo, sube. Cuando la leva se escapa, la cabeza cae sobre el yunque.",
  alt: "Un brazo largo de madera descansa sobre un pivote en la mitad. Un bloque pesado está en su extremo izquierdo sobre un yunque. Su extremo derecho, corto, toca una rueda con cuatro levas puntiagudas que está sobre un poste.",
  parts: {
    wheel: { name: "Rueda de levas", note: "Una rueda con levas puntiagudas alrededor de su borde. Gira todo el tiempo. Cada leva empuja hacia abajo el extremo corto del brazo." },
    helve: { name: "Brazo oscilante", note: "El brazo largo, llamado mango. El pivote está entre sus dos extremos, así que empujar un extremo hacia abajo levanta el otro." },
    head: { name: "Cabeza del martillo", note: "El bloque pesado del extremo largo. Fíjate en que sube despacio y cae rápido." },
    pivot: { name: "Pivote", note: "El pasador sobre el que oscila el brazo. Se queda quieto." },
    anvil: { name: "Yunque", note: "El bloque que golpea la cabeza. No se mueve." }
  },
  controls: { n: { label: "Levas en la rueda", options: { 2: "2 levas", 4: "4 levas", 6: "6 levas" } } },
  speed: { label: "Velocidad" },
  readouts: { h: "Cabeza levantada", b: "Golpes" },
  how: [
    "La rueda gira. Una leva encuentra el extremo corto del brazo y lo empuja hacia abajo. Como el pivote está entre los extremos, el extremo largo con la cabeza pesada sube.",
    "La leva solo llega hasta cierto punto. Cuando su punta se desliza más allá del extremo del brazo, nada sostiene el brazo arriba. La cabeza cae por su propio peso y golpea el yunque. Un momento después llega la siguiente leva.",
    "El extremo largo se mueve mucho más que el corto. Un pequeño empujón en el extremo corto da un gran balanceo de la cabeza. Prueba 2 levas, luego 6, y cuenta los golpes por cada vuelta de la rueda."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Los postes que sujetan el pivote y la rueda, la base, la forma del yunque y todos los tamaños son inventados. Las levas están dibujadas como simples púas. La cabeza cae solo por su propio peso y rebota un poco en el yunque. La opción de 2 o 6 levas se añadió para comparar.",
  text: "Una modificación del martillo de báscula o de disparo, ilustrado en el N.º 74. En este el mango del martillo es una palanca de primer género. En el N.º 74 es una palanca de tercer género."
});
