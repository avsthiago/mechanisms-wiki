M507.tr(167, {
  title: "Tambor con ranura espiral sin fin",
  lede: "Un tambor vertical tiene una sola ranura que le da la vuelta entera. La mitad de la ranura sube en diagonal y la otra mitad baja. Un perno en un bloque deslizante va dentro de la ranura, así que el bloque sube y baja una vez por cada vuelta del tambor. Brown dice que se usaba en lugar de una manivela en una máquina de vapor.",
  alt: "Un tambor vertical entre una placa superior y una inferior. Una ranura oscura cruza en diagonal su cara frontal. A la derecha, un bloque se desliza por una varilla vertical, y un perno rojo corto sale del bloque hacia la ranura.",
  parts: {
    drum: { name: "Tambor con ranura", note: "Un tambor vertical que gira sobre un eje. Una ranura le da la vuelta entera, sube por un lado y baja por el otro, y se une consigo misma." },
    pin: { name: "Perno", note: "Una clavija corta que encaja en la ranura. Fíjate en él: sube durante media vuelta y baja durante la otra media." },
    carriage: { name: "Bloque deslizante", note: "Un bloque que se desliza arriba y abajo por una varilla vertical. Lleva el perno y solo puede moverse recto, hacia arriba y hacia abajo." }
  },
  controls: { stroke: { label: "Cuánto se desliza el bloque", options: { 25: "Poco", 40: "Medio", 55: "Mucho" } } },
  readouts: { pos: "Altura del bloque", vel: "Velocidad del bloque" },
  how: [
    "Fíjate en el perno rojo. El tambor gira, y la ranura pasa por delante de él. En el frente del tambor, la ranura baja hacia la derecha. En la parte de atrás vuelve a subir. La pared de la ranura empuja el perno, y el perno empuja el bloque.",
    "La ranura no tiene fin. Donde termina la pendiente de bajada, da la vuelta y empieza la de subida. Así el tambor puede seguir girando en el mismo sentido mientras el bloque sube, luego baja y vuelve a subir. Cada recorrido dura media vuelta.",
    "También funciona al revés. Si el bloque se empuja hacia arriba y hacia abajo, el perno empuja las paredes de la ranura y hace girar el tambor. Así podría sustituir a una manivela. Prueba Poco, Medio y Mucho. Un recorrido más largo obliga al bloque a ir más rápido para terminarlo en la misma vuelta."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Las placas de arriba y de abajo, el eje, la varilla vertical, el bloque deslizante y el perno son inventados. También lo son el tamaño del tambor y la profundidad y el ancho de la ranura. Brown solo muestra una línea fina para la ranura. Aquí está tallada en el tambor para que el perno pueda entrar. La ranura tiene una forma que hace que el bloque se mueva a velocidad constante, con un giro corto y suave en cada extremo. La opción de cuánto se desliza el bloque se añadió.",
  values: {},
  text: "Un tambor o cilindro que tiene una ranura espiral sin fin que le da la vuelta entera; una mitad de la ranura tiene su paso en un sentido y la otra mitad en el sentido opuesto. Un perno en una varilla de movimiento rectilíneo alternativo trabaja en la ranura, y convierte así el movimiento alternativo en movimiento giratorio. Se ha usado como sustituto de la manivela en una máquina de vapor."
});
