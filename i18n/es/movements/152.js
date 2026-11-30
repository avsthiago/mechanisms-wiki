M507.tr(152, {
  title: "Elipsógrafo",
  lede: "Una barra plana tiene dos pernos que se deslizan por dos ranuras en ángulo recto, y un lápiz fijo a la barra. Al girar la barra, el lápiz dibuja un óvalo, llamado elipse. Los dibujantes usaban esta herramienta para trazar óvalos que un compás no puede hacer.",
  alt: "Una placa plana en forma de cruz, con una ranura recta a lo largo de cada brazo, sobre un tablero. Una barra larga e inclinada descansa sobre ella. Dos pernos de la barra se deslizan por las ranuras, y un lápiz rojo cerca del extremo superior izquierdo de la barra dibuja un óvalo oscuro alrededor de la placa.",
  parts: {
    frame: { name: "Pieza en cruz", note: "Una placa en forma de cruz que no se mueve. Cada uno de sus dos brazos tiene una ranura recta, y las ranuras se cruzan en el centro." },
    bar: { name: "Barra giratoria", note: "Una barra plana que haces girar. Se apoya sobre la pieza en cruz, y sus pernos quedan sujetos en las ranuras." },
    stud: { name: "Pernos", note: "Dos clavijas bajo la barra. Una se desliza por la ranura horizontal y la otra por la ranura vertical, así que cada una solo puede moverse en línea recta." },
    pin: { name: "Lápiz", note: "El lápiz rojo está fijo a la barra, más allá de un perno. Fíjate en él. Deja una línea oscura mientras da la vuelta." }
  },
  controls: { e: { label: "Distancia del lápiz al perno", presets: { 30: "Cerca", 60: "Media", 105: "Lejos" } } },
  readouts: { w: "Ancho", h: "Alto", a: "Giro de la barra" },
  how: [
    "Los dos pernos están en dos ranuras que se cruzan en ángulo recto. La barra tiene una longitud fija entre ellos. Así que cuando un perno se desliza hacia el centro, el otro debe alejarse de él.",
    "El lápiz está fijo a la barra, más allá de un perno. Al girar la barra, los pernos van y vienen en línea recta, y el lápiz recorre un óvalo. Es ancho en la dirección de la ranura horizontal y más corto en la vertical.",
    "Prueba Cerca, luego Lejos. Cuanto más cerca del perno está el lápiz, más plano sale el óvalo."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown muestra dos ranuras en cada brazo. El modelo tiene una en cada uno, que es todo lo que los pernos necesitan. El tablero bajo la pieza en cruz, el grosor de la placa y de la barra, y todas las medidas son inventados. La línea se dibuja un poco por encima del tablero para que se vea. Las otras posiciones del lápiz se añadieron para comparar.",
  values: {},
  text: "Un elipsógrafo. La barra giratoria (mostrada en posición oblicua) lleva dos pernos que se deslizan en las ranuras de la pieza en cruz. Al hacer girar la barra, un lápiz unido a ella describe una elipse gracias al movimiento rectilíneo de los pernos en las ranuras."
});
