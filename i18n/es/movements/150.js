M507.tr(150, {
  title: "Levas de expansión para una válvula",
  lede: "Cuatro levas de distinto tamaño están una al lado de otra en un eje que gira. Desliza el montón de levas a lo largo del eje, y una leva distinta queda bajo la palanca. Una leva más grande levanta la palanca más alto, así que la varilla de la válvula se mueve más.",
  alt: "Un eje visto desde su extremo, con cuatro levas redondas, cada una algo más grande que la de delante. Una palanca larga descansa sobre una leva y está sujeta en su extremo lejano a un poste. Una varilla cuelga del medio de la palanca y se desliza en una guía.",
  parts: {
    shaft: { name: "Eje motor", note: "Gira todo el tiempo. La marca oscura de su extremo muestra el giro." },
    cams: { name: "Cuatro levas", note: "Cada una es una placa redonda con un bulto. Los bultos son de distinto tamaño. Todo el montón se desliza a lo largo del eje." },
    key: { name: "Chaveta deslizante", note: "Una tira larga a lo largo del eje. Hace que las levas giren con el eje, pero les deja deslizarse. Fíjate en cómo gira." },
    lever: { name: "Palanca", note: "Sujeta por un pasador en su extremo derecho. Su extremo izquierdo descansa sobre la leva que está alineada con ella." },
    rod: { name: "Varilla de la válvula", note: "Cuelga del medio de la palanca y se desliza hacia arriba y hacia abajo en una guía. Mueve la válvula." }
  },
  controls: { cam: { label: "Leva en uso", options: { "0": "La más pequeña", "1": "Pequeña", "2": "Grande", "3": "La más grande" } } },
  readouts: { lift: "Subida de la palanca", rod: "Recorrido de la varilla" },
  how: [
    "El eje gira. Cada leva gira con él, y cada una tiene un bulto. Cuando un bulto llega arriba, empuja hacia arriba el extremo izquierdo de la palanca. Cuando el bulto ha pasado, la palanca vuelve a caer.",
    "La varilla de la válvula cuelga del medio de la palanca, así que se mueve hacia arriba y hacia abajo con la palanca, pero solo la mitad de lejos. Solo importa la leva que está alineada con la palanca. Las otras giran a su lado sin tocarla.",
    "Prueba La más pequeña, luego La más grande. Fíjate en cómo se desliza el montón de levas, y luego en la palanca y la varilla. Un bulto más grande da un recorrido más largo."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El número de levas, sus tamaños y la forma de cada bulto son inventados. El poste del pasador de la palanca, la guía de la varilla, la pared del cojinete detrás del eje y la base se añadieron para sostenerlo. Brown dibuja la palanca de lado. Aquí el extremo de la palanca es un pie pequeño y puntiagudo, y la altura de la palanca se calcula exactamente a partir del borde de la leva que tiene debajo. Cuando un bulto grande sube junto al pie, levanta la palanca por su barra. La chaveta larga a lo largo del eje está dibujada para mostrar cómo las levas se deslizan pero giran con el eje.",
  text: "Un movimiento de válvula para trabajar con expansión del vapor. La serie de levas de distinto desplazamiento se puede mover a lo largo del eje de modo que cualquiera de ellas pueda actuar sobre la palanca a la que está conectada la varilla de la válvula. Se produce un movimiento mayor o menor de la válvula según que una leva de mayor o menor desplazamiento esté frente a la palanca."
});
