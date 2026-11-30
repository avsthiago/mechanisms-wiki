M507.tr(408, {
  title: "Centrolineal",
  lede: "Una hoja larga tiene dos patas planas fijas a su extremo en un ángulo determinado. Las patas se apoyan en dos clavijas del papel. Por mucho que se mueva la herramienta, la hoja sigue apuntando a un punto lejano que está fuera de la página. Un lápiz a lo largo de la hoja dibuja líneas que se cruzan todas en ese punto.",
  alt: "Vista desde arriba: una hoja larga y plana que termina en un disco redondo, con dos patas planas que se abren desde el disco hacia arriba a la izquierda y abajo a la izquierda. Dos clavijas del papel tocan los bordes interiores de las patas. A lo largo de la hoja se ha dibujado un abanico de líneas de lápiz.",
  parts: {
    blade: { name: "Hoja y disco", note: "La regla larga con un extremo redondo. Su borde superior es el borde de dibujo. Está alineado exactamente con el centro del disco." },
    legs: { name: "Dos patas", note: "Brazos planos fijos al disco en un ángulo determinado. Sus bordes interiores también están alineados con el centro del disco." },
    pins: { name: "Dos clavijas", note: "Clavadas en el papel. Los bordes interiores de las patas se apoyan en ellas, así que el disco solo puede moverse por un camino curvo." },
    pencil: { name: "Lápiz", note: "Dibuja a lo largo del borde superior de la hoja. Fíjate en las líneas rojas. Si fueran más largas, se cruzarían todas en un punto." }
  },
  controls: { d: { label: "Clavijas a la articulación", presets: { "70": "Cerca", "95": "Media", "115": "Lejos" } } },
  speed: { label: "Velocidad", unit: " ciclos por min" },
  readouts: { a: "Giro de la hoja", n: "Líneas", f: "Punto de encuentro" },
  values: { " of ": " de " },
  how: [
    "Las patas están fijas al disco, y sus bordes interiores se apoyan en las dos clavijas. Así la herramienta solo tiene una forma de moverse. Se desliza por un camino curvo mientras gira.",
    "Al moverse, la hoja gira justo lo necesario para seguir apuntando al mismo punto. Ese punto está muy lejos a la izquierda, más allá del borde del papel. Cada línea que dibuja el lápiz es parte de una línea que pasa por él, así que las líneas se abren en abanico desde allí.",
    "Las clavijas fijan dónde está ese punto. Prueba las clavijas cerca de la articulación, luego lejos de ella, y mira cómo las líneas se abren más o menos."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown dibuja la hoja, el disco, las patas y los pomos de sujeción; las ranuras curvas y los pomos se han dejado fuera y las patas están fijas. El papel, las dos clavijas y el lápiz se han añadido para mostrar cómo funciona. En el dibujo las clavijas son solo un diagrama. Los tamaños son inventados.",
  text: "Centrolineal para trazar líneas hacia un punto inaccesible o incómodamente lejano; se usa sobre todo en perspectiva. El borde superior o de dibujo de la hoja y el dorso de las patas móviles deben cortar el centro de la articulación. El diagrama geométrico indica el modo de ajustar el instrumento; las patas que lo forman pueden formar ángulos desiguales con la hoja. En cada extremo de la línea de puntos que cruza la central se inserta una clavija en vertical contra la que trabaja el instrumento. Suponiendo que sea incómodo prolongar las líneas convergentes hasta que se corten, incluso de forma temporal, con el fin de ajustar el instrumento como se muestra, puede hallarse una convergencia correspondiente entre ellas trazando una línea paralela a cada una e interior a ella."
});
