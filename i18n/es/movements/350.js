M507.tr(350, {
  title: "Movimiento de traslación con palanca",
  lede: "Una palanca larga con una ranura en cada extremo oscila en torno a un pasador que va sobre una barra. Una ranura sujeta un pasador que se queda quieto. La otra sujeta un pasador que se mueve de lado a lado. La palanca desliza entonces la barra de un lado a otro en sus guías.",
  alt: "Una palanca inclinada con una ranura en cada extremo cruza una barra plana y horizontal. La ranura de arriba sujeta un pasador fijo a la pared. La ranura de abajo sujeta un pasador en una pequeña corredera que se mueve a lo largo de un raíl. La parte media de la palanca está articulada a un poste sobre la barra, que se desliza en dos guías.",
  parts: {
    slide: { name: "Pasador móvil", note: "Un pasador en una pequeña corredera que corre a lo largo de un raíl. Es la pieza que se empuja de lado a lado." },
    lever: { name: "Palanca", note: "Tiene una ranura en cada extremo y está articulada a la barra por la mitad. Se inclina hacia un lado y luego hacia el otro." },
    bar: { name: "Barra", note: "La barra plana que se desliza en dos guías. Fíjate en cómo va de un lado a otro." },
    pin: { name: "Pasador fijo", note: "No se mueve. Está en la ranura de arriba y la palanca se desliza a lo largo de él al inclinarse." }
  },
  controls: { reach: { label: "Hasta dónde llega el pasador móvil", presets: { 20: "Poco", 45: "Medio", 55: "Mucho" } } },
  readouts: { d: "Pasador móvil", b: "Barra", t: "Inclinación de la palanca" },
  how: [
    "Mira la palanca. Su ranura de arriba se desliza sobre el pasador fijo, así que la palanca solo puede inclinarse en torno a ese pasador. El pasador móvil de la ranura de abajo empuja el extremo inferior de la palanca a izquierda y derecha, y la palanca se inclina con él.",
    "La parte media de la palanca está articulada a un poste sobre la barra. Cuando la palanca se inclina, ese pasador es llevado hacia un lado y se lleva la barra con él. La barra está más cerca del pasador fijo que el pasador móvil, así que se mueve mucho menos que el pasador móvil.",
    "Prueba los tres ajustes del control. Un alcance mayor hace que la palanca se incline más y que la barra recorra más camino, pero la barra siempre se mueve menos que el pasador móvil."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown no muestra ningún mando para el pasador de abajo, así que se añadió una corredera en un raíl que va de un lado a otro por sí sola. La pared, el raíl, las guías, el poste de la barra y todos los tamaños son inventados. El poste está cortado más corto que en el dibujo para que quede libre del pasador fijo.",
  values: { " deg": " grados" },
  text: "Movimiento de traslación o de vaivén. Al estar quieto el pasador de la ranura de arriba, y hacer que el de la ranura de abajo se mueva en la dirección de la línea de puntos horizontal, la palanca, por su conexión con la barra, dará a esta un movimiento de traslación en sus guías, a, a."
});
