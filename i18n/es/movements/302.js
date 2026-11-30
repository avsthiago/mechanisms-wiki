M507.tr(302, {
  title: "Escape de volante de balancín",
  lede: "Un peso hace girar una rueda con dientes de sierra en el borde. Dos plaquitas en una varilla que se mece atrapan sus dientes por turnos, y así la rueda avanza un paso cada vez. Una barra con una bola pesada en cada extremo está fija a la varilla y hace más lento el vaivén.",
  alt: "Una banda ancha vista de lado, con una fila de dientes de sierra en su borde de arriba, apoyada en un eje vertical. Justo encima de los dientes, una varilla apunta directo hacia ti y se ve de frente como un círculo pequeño. Dos plaquitas planas y cortas se abren hacia abajo desde la varilla, como una V invertida: una llega a los dientes del lado cercano y otra a los del lado lejano. Detrás de la banda, una barra larga está fija de través en la varilla, con una bola grande en cada extremo.",
  parts: {
    wheel: { name: "Rueda de corona", note: "Sus dientes se levantan alrededor del borde como las puntas de una corona. Un peso, que no se ve, intenta hacerla girar. Los dientes más cercanos a ti van hacia la derecha. Fíjate en el diente rojo, que da la vuelta paso a paso." },
    verge: { name: "Varilla y paletas", note: "La varilla está atravesada sobre la parte de arriba de la rueda y se mece de un lado a otro. Una plaquita plana entra en los dientes del lado cercano y la otra en los del lado lejano. Las plaquitas se llaman paletas." },
    balance: { name: "Balancín", note: "Una barra con una bola en cada extremo, fija a la varilla. Es pesada y le cuesta arrancar y detenerse. Por eso cada pulso tarda un tiempo." }
  },
  controls: { rb: { label: "Bolas en la barra", presets: { "60": "Cerca de la varilla", "80": "A medio camino", "100": "En los extremos" } } },
  readouts: { beat: "Pulsos", swing: "Oscilación" },
  how: [
    "Estás mirando a lo largo de la varilla que se mece. El peso hace girar la rueda de corona, así que los dientes más cercanos a ti van hacia la derecha y los del lado lejano van hacia la izquierda. Un diente cercano presiona la paleta cercana y la aparta. Eso hace girar la varilla, que baja la paleta lejana sobre los dientes del lado lejano.",
    "La paleta cercana sube hasta que su diente se escapa por debajo del extremo. La rueda da un salto, pero enseguida un diente lejano cae sobre la paleta lejana. Ese diente empuja la varilla de vuelta hacia el otro lado. El balancín pesado no se detiene de golpe, así que por un instante la paleta incluso empuja la rueda hacia atrás. Cada empujón y cada escape es un pulso, y la rueda avanza un diente cada dos pulsos.",
    "Nada tira del balancín de vuelta al centro. Solo su peso marca el ritmo. Con las bolas lejos, el balancín cuesta más de girar, así que los pulsos quedan más separados. Prueba Cerca de la varilla, luego En los extremos, y cuenta los pulsos."
  ],
  note: "Este modelo está reconstruido a partir del dibujo y de la descripción de Brown. Brown muestra la banda de dientes de lado, las dos paletas y el balancín. Los soportes, la base y las medidas son inventados, y el peso que hace girar la rueda no está. Las paletas están más separadas de lo que las dibuja Brown, y los dientes son más grandes, con pequeñas puntas planas, para que cada diente se atrape a tiempo. Deslizar las bolas por la barra es invención nuestra, aunque los relojes antiguos de este tipo se ajustaban de forma parecida. El contacto entre dientes y paletas se calcula en la vista plana de frente. Las piezas se deslizan unas sobre otras sin roce, y el roce que mantiene estable la oscilación es una suposición sencilla.",
  values: { " a min": " por min" },
  text: "Escape de volante de balancín. C es el balancín; A y B son las paletas; y D es la rueda de escape."
});
