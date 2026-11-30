M507.tr(332, {
  title: "Movimiento paralelo de balancín lateral",
  lede: "En una máquina de balancín lateral, una palanca larga oscila abajo, junto al cilindro, y una biela lateral une su extremo con lo alto del vástago del pistón. El extremo de la palanca se mueve siguiendo una curva, pero el vástago debe moverse en línea recta. Unas pocas barras ligeras lo mantienen recto.",
  alt: "Una palanca larga que oscila sobre un eje abajo a la izquierda. Una biela lateral sube desde su extremo hasta una cruceta en lo alto del vástago del pistón, que sale de un cilindro transparente. Una barra vertical se apoya en la palanca, una barra corta une su extremo superior con la cruceta y una barra de radio sujeta su parte media desde un pasador fijo a la derecha.",
  parts: {
    lever: { name: "Palanca lateral", note: "Una palanca larga que oscila sobre un eje, abajo. Su extremo lejano se mueve siguiendo una curva." },
    side: { name: "Biela lateral", note: "Une el extremo de la palanca con la cruceta en lo alto del vástago del pistón. Transmite el empuje entre el pistón y la palanca." },
    links: { name: "Barras paralelas", note: "Una barra vertical se apoya en la palanca y otra barra une su extremo superior con la cruceta. Junto con la biela lateral y la palanca forman una caja cuyos lados opuestos se mantienen paralelos." },
    radius: { name: "Barra de radio", note: "Gira sobre un pasador fijo y sujeta la parte media de la barra vertical, de modo que ese punto no pueda seguir la curva de la palanca." },
    rod: { name: "Vástago del pistón", note: "Lleva una pieza transversal en su extremo superior, llamada cruceta. Fíjate en que su trazo rojo se mantiene recto." }
  },
  controls: { swing: { label: "Oscilación de la palanca", presets: { 6: "Corta", 12: "Normal", 18: "Larga" } } },
  readouts: { lever: "Palanca", off: "Desvío", worst: "Máximo" },
  closed: "Cilindro",
  how: [
    "Mira el extremo de la palanca. Se mueve siguiendo parte de un círculo y su trazo gris se curva. La cruceta en lo alto del vástago del pistón cuelga de ese extremo por medio de la biela lateral, y aun así su trazo rojo es una línea recta.",
    "El pie de la barra vertical lo mueve la palanca, cuya curva se dobla hacia un lado. Cerca de su parte media la sujeta la barra de radio, cuya curva se dobla hacia el otro. Un punto entre ambas se mueve casi en línea recta. La caja de barras copia el movimiento de ese punto en la cruceta, solo que más grande.",
    "La lectura Desvío muestra cuánto se aparta el vástago hacia un lado, en milímetros. Se mantiene diminuta. Prueba una oscilación corta, luego una larga, y mira crecer el error máximo. Elige Cerrado para ver el cilindro tal como se ve por fuera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown muestra una palanca y un juego de barras; una máquina real tiene un par, uno a cada lado del cilindro. Se añadieron el cojinete del eje, el poste del pasador fijo, el soporte bajo el cilindro y el suelo. El cilindro se hizo un poco más profundo que en el dibujo para que el pistón tenga espacio. El pasador fijo se movió un poco respecto de donde lo dibujó Brown, para que la línea salga lo más recta posible. La palanca oscila de forma pareja, como la haría la manivela de la máquina.",
  text: "Un movimiento paralelo usado para el vástago del pistón de las máquinas marinas de balancín lateral. F, C, es la barra de radio, y E la cruceta a la que se une la barra paralela, E, D."
});
