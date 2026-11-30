M507.tr(331, {
  title: "Máquina con cruceta ranurada",
  lede: "La muñequilla de una manivela trabaja en una ranura cortada de lado a lado de la cruceta. La muñequilla se desliza por la ranura mientras empuja la cruceta hacia arriba y hacia abajo. La cruceta corre entre dos columnas, así que solo puede moverse en línea recta.",
  alt: "Un armazón de máquina con dos columnas y una viga transversal arriba. Un bloque ancho con una ranura larga sube y baja entre las columnas. La muñequilla está en la ranura y un gran volante de inercia queda detrás.",
  parts: {
    crank: { name: "Volante y manivela", note: "Una rueda pesada en un eje, con un brazo corto. El peso de la rueda mantiene la manivela girando de forma pareja." },
    wrist: { name: "Muñequilla", note: "El pasador en la punta del brazo. Fíjate en cómo gira y se desliza de un lado a otro en la ranura." },
    yoke: { name: "Cruceta ranurada", note: "Un bloque ancho con una ranura larga. Las columnas de los dos lados lo sujetan, así que solo sube y baja." },
    piston: { name: "Vástago y pistón", note: "Baja desde la cruceta, atraviesa la base y entra en el cilindro." }
  },
  controls: { r: { label: "Radio de la manivela", presets: { 14: "Corto", 24: "Medio", 34: "Largo" } } },
  readouts: { y: "Cruceta", x: "Muñequilla en la ranura", s: "Carrera" },
  closed: "Cilindro",
  how: [
    "La muñequilla da vueltas en círculo. La ranura tiene justo el ancho de la muñequilla. La muñequilla puede deslizarse de un lado a otro por la ranura, pero empuja la cruceta hacia arriba y hacia abajo.",
    "No hay biela, así que nada se inclina y nada empuja la cruceta hacia un lado. La cruceta va más rápido cuando la muñequilla está a la altura del eje. Se detiene un instante cuando la muñequilla está en el punto más alto y en el más bajo.",
    "Prueba un radio corto, luego uno largo. Mira hasta dónde llega la cruceta y cuánto se desliza la muñequilla por la ranura. Elige Cerrado para ver el cilindro tal como se ve por fuera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El cilindro, su tapa, la base, la viga que sostiene el eje, el brazo de la manivela y todos los tamaños son inventados. Se quitaron los tirantes cruzados entre las columnas para que se vea la manivela. El cilindro es transparente para que se vea el pistón.",
  text: "Una máquina con un movimiento de manivela como el representado en los N.º 93 y 279 de esta tabla, con el muñón de la muñequilla de la manivela trabajando en una cruceta ranurada, A. Esta cruceta trabaja entre las guías de columna, D, D, del armazón de la máquina."
});
