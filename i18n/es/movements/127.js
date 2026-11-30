M507.tr(127, {
  title: "Cremalleras de bomba de aire",
  lede: "Un mango largo balancea una rueda dentada de un lado a otro. La rueda empuja dos barras dentadas, llamadas cremalleras, una a cada lado. Una cremallera sube mientras la otra baja, así que dos bombas trabajan por turnos: una empuja aire mientras la otra lo aspira.",
  alt: "Una rueda dentada con un mango largo e inclinado que atraviesa su centro. A cada lado de la rueda hay una barra dentada recta, la de la izquierda más alta que la de la derecha. Cada barra termina en una varilla y un disco dentro de un tubo transparente.",
  parts: {
    gear: { name: "Engranaje", note: "La rueda del medio. Sus dientes encajan en los huecos de las dos cremalleras. Fíjate en la franja roja que se balancea de un lado a otro." },
    lever: { name: "Mango", note: "Una barra larga fija al eje de la rueda. Una persona empuja sus extremos hacia arriba y hacia abajo para balancear la rueda." },
    rack: { name: "Cremalleras", note: "Dos barras rectas con dientes. Una es empujada hacia arriba y la otra es tirada hacia abajo. Fíjate en las bandas rojas." },
    piston: { name: "Pistones y varillas", note: "Cada cremallera lleva una varilla y un disco que se desliza en un tubo. El disco empuja el aire hacia fuera en un golpe y lo aspira en el siguiente." }
  },
  controls: { swing: { label: "Cuánto se balancea el mango", presets: { "50": "Poco", "80": "Medio", "120": "Mucho" } } },
  closed: "Bombas",
  readouts: { h: "Mango", l: "Pistón izquierdo", r: "Pistón derecho" },
  how: [
    "Balancea el mango y la rueda gira hacia un lado y luego hacia atrás. Sus dientes empujan los dientes de las dos cremalleras a la vez. La cremallera de la derecha sube mientras la de la izquierda baja. Luego cambian.",
    "Cada cremallera está unida a una varilla y a un disco, llamado pistón, que ajusta en un tubo. Cuando un pistón baja, empuja el aire fuera de su tubo. Cuando sube, aspira aire. Las dos bombas trabajan siempre por turnos contrarios, así que siempre hay una bomba empujando aire.",
    "Prueba Poco, luego Mucho. Fíjate en cuánto se deslizan los discos dentro de los tubos. Elige Cerrado para ver las bombas como se ven desde fuera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown muestra la rueda, el mango y las dos cremalleras. La placa y la base que sujetan los ejes, los rieles guía detrás de las cremalleras, las varillas, los discos y los tubos de las bombas, los tamaños y el número de dientes son inventados. La elección de cuánto se balancea el mango se añadió para mostrar qué cambia.",
  text: "Movimiento usado en las bombas de aire. Al hacer oscilar la palanca fija en el mismo eje que el engranaje recto, se transmite un movimiento rectilíneo alternativo a las cremalleras de cada lado, que están unidas a los pistones de dos bombas, de modo que una cremallera siempre asciende mientras la otra desciende."
});
