M507.tr(172, {
  title: "Movimiento en forma de huevo",
  lede: "Una manivela empuja una barra larga en círculo, mientras un punto de la barra está sujeto en un pivote giratorio. Un lápiz en la barra dibuja entonces una forma redondeada como un huevo. Muestra cómo un movimiento redondo se puede deformar en otra forma.",
  alt: "Dos discos planos unidos por una correa abajo a la izquierda. Una barra plana larga está unida con una clavija al disco de abajo y se desliza por un pivote giratorio a la derecha. Un lápiz rojo en la barra dibuja una línea oscura con forma de huevo sobre un tablero.",
  parts: {
    drive: { name: "Disco motriz y correa", note: "Tú haces girar el disco de arriba. La correa lleva su giro al disco de abajo." },
    crank: { name: "Disco de la manivela", note: "El disco de abajo tiene una clavija cerca del borde. La clavija da vueltas en un círculo pequeño y lleva el extremo de la barra." },
    bar: { name: "Barra con ranura", note: "Una barra larga hecha con dos rieles con un hueco entre ellos. Un extremo está en la clavija de la manivela. La clavija del pivote giratorio se desliza por el hueco." },
    pen: { name: "Lápiz", note: "El lápiz rojo está fijo a la barra. Fíjate en él. Deja una línea oscura con forma de huevo." },
    post: { name: "Poste del pivote giratorio", note: "Un poste que no se mueve, con una clavija arriba. La barra puede girar sobre la clavija y deslizarse por ella." }
  },
  controls: { d: { label: "Distancia del lápiz a la manivela", presets: { 88: "Cerca de la manivela", 105: "Como en el dibujo", 140: "Cerca del pivote" } } },
  readouts: { c: "Manivela", t: "Inclinación de la barra", s: "Hasta el pivote" },
  how: [
    "La clavija de la manivela da vueltas en un círculo pequeño y lleva un extremo de la barra. Más adelante, la barra está sujeta por la clavija del pivote giratorio. Así que la barra tiene que girar y deslizarse mientras da vueltas la manivela.",
    "El lápiz está en la barra, lejos de la manivela. Se mueve con la clavija de la manivela, y también sube y baja al inclinarse la barra. Las dos cosas juntas hacen una forma más gruesa en un extremo, como un huevo.",
    "Prueba Cerca de la manivela, luego Cerca del pivote, y compara. Cuanto más cerca del pivote está el lápiz, más plano sale el huevo."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown no muestra ranura ni tablero. Los dos rieles que forman la ranura, el brazo de la manivela, el poste del pivote, el tablero, la correa y todas las medidas son inventados. El huevo punteado se dibuja de antemano para que veas adónde va el lápiz. Las otras posiciones del lápiz se añadieron para comparar.",
  values: {},
  text: "Un modo de obtener un movimiento elíptico en forma de huevo."
});
