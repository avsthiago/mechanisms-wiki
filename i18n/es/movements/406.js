M507.tr(406, {
  title: "Dibujar parábolas",
  lede: "Una regla, una escuadra y un trozo de cordón dibujan una parábola, la curva de una pelota lanzada. El lápiz siempre está a la misma distancia de una clavija que de la regla. Los espejos curvos y los arcos de los puentes usan esta forma.",
  alt: "Una regla larga está sobre la parte de arriba de una hoja de papel. De ella cuelga una escuadra, con su cabeza apoyada contra la regla y su hoja larga apuntando hacia abajo de la página. Una clavija está clavada en el papel junto a la hoja. Un cordón va del extremo inferior de la hoja, por su borde hacia arriba, hasta un lápiz, y del lápiz a la clavija. El lápiz dibuja una curva en forma de arco alrededor de la clavija.",
  parts: {
    edge: { name: "Regla", note: "Se mantiene quieta sobre el papel. Su borde inferior es la línea guía de la curva, llamada directriz." },
    square: { name: "Escuadra", note: "Su cabeza se desliza por la regla, así que su hoja apunta siempre hacia abajo de la página. Se le da la vuelta para dibujar la otra mitad." },
    string: { name: "Cordón", note: "Atado al extremo inferior de la hoja y a la clavija. Mide exactamente lo mismo que la hoja." },
    pin: { name: "Clavija", note: "Clavada en el papel en el foco de la curva." },
    pencil: { name: "Lápiz", note: "Mantiene el cordón tenso contra la hoja. Fíjate en que las dos distancias de los valores se mantienen iguales." }
  },
  controls: { f: { label: "De la clavija a la regla", options: { "25": "Cerca", "40": "En medio", "60": "Lejos" } } },
  speed: { label: "Velocidad", unit: " vueltas por min" },
  readouts: { p: "Hasta la clavija", e: "Hasta la regla" },
  how: [
    "La escuadra se desliza por la regla con su hoja apuntando hacia abajo de la página. El cordón va desde el extremo de la hoja, por su borde hacia arriba hasta el lápiz, y luego a la clavija. El lápiz mantiene el cordón tenso contra la hoja y dibuja una mitad de la curva. Luego se da la vuelta a la escuadra para la otra mitad.",
    "El cordón mide exactamente lo mismo que la hoja. La parte que va por la hoja y la parte que va hasta la clavija suman siempre esa longitud. Así el lápiz está siempre tan lejos de la clavija como de la regla, y eso hace que la curva sea una parábola.",
    "Prueba la clavija cerca de la regla, luego lejos de ella. Una clavija cercana da una curva estrecha y puntiaguda, y una clavija lejana da una curva ancha y plana."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El papel, los tamaños y la forma de la cabeza de la escuadra son inventados. La clavija es una chincheta de cabeza plana, lo bastante baja para que la hoja pase por encima. La escuadra se levanta y se da la vuelta en lo alto de la curva para dibujar la segunda mitad.",
  text: "Medio mecánico para describir parábolas, dados la base, la altura, el foco y la directriz. Colóquese la regla con el lado más cercano coincidiendo con la directriz, y la escuadra con la cabeza contra la misma, de modo que la hoja sea paralela al eje, y procédase con el lápiz en el seno del hilo, como en el caso anterior."
});
