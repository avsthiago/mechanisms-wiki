M507.tr(336, {
  title: "Movimiento paralelo marino con eje oscilante",
  lede: "En una máquina de balancín lateral, una palanca larga oscila abajo y una biela lateral une su extremo con lo alto del vástago del pistón. El extremo de la palanca se mueve siguiendo una curva, pero el vástago debe moverse recto. Aquí las barras que lo mantienen recto cuelgan de brazos cortos en un eje oscilante sobre el cilindro.",
  alt: "Una palanca larga que oscila sobre un eje abajo a la izquierda. Una biela lateral sube desde su extremo hasta la cruceta en lo alto del vástago del pistón, que sale de un cilindro transparente. Una barra vertical se apoya en la palanca; su extremo superior lo sujeta un brazo corto sobre un eje en un cojinete fijo, y una barra inclinada la une con la cruceta.",
  parts: {
    lever: { name: "Palanca lateral", note: "Una palanca larga que oscila sobre un eje, abajo. Su extremo lejano se mueve siguiendo una curva." },
    side: { name: "Biela lateral", note: "Une el extremo de la palanca con la cruceta en lo alto del vástago del pistón. Transmite el empuje entre el pistón y la palanca." },
    links: { name: "Barras paralelas", note: "Una barra vertical se apoya en la palanca y una barra inclinada une su extremo superior con la cruceta. Junto con la biela lateral y la palanca forman una caja cuyos lados opuestos se mantienen paralelos." },
    radius: { name: "Eje oscilante y brazo", note: "Un brazo corto fijo en un eje que oscila en un cojinete fijo. Sujeta el extremo superior de la barra vertical sobre una curva corta propia." },
    rod: { name: "Vástago del pistón", note: "Lleva una pieza transversal en su extremo superior, llamada cruceta. Fíjate en que su trazo rojo se mantiene recto." }
  },
  controls: { swing: { label: "Oscilación de la palanca", presets: { 4: "Corta", 10: "Normal", 13: "Larga" } } },
  readouts: { lever: "Palanca", off: "Desvío", worst: "Máximo" },
  closed: "Cilindro",
  how: [
    "Mira el extremo de la palanca. Se mueve siguiendo parte de un círculo y su trazo gris se curva. La cruceta del vástago del pistón cuelga de ese extremo por medio de la biela lateral, y aun así su trazo rojo es una línea recta.",
    "El pie de la barra vertical lo mueve la palanca, cuya curva se dobla hacia un lado. Su extremo superior lo sujeta el brazo corto, cuya curva se dobla hacia el otro. Un punto bajo de la barra vertical se mueve casi en línea recta. La caja de barras copia el movimiento de ese punto en la cruceta, solo que más grande.",
    "La lectura Desvío muestra cuánto se aparta el vástago hacia un lado, en milímetros. Un brazo corto hace una curva cerrada, así que el error crece rápido con una oscilación larga. Prueba una oscilación corta, luego una larga, y compara el error máximo. Elige Cerrado para ver el cilindro y la caja de válvulas tal como se ven por fuera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown muestra una palanca y un juego de barras; una máquina real tiene un par, uno a cada lado del cilindro, con los brazos en los dos extremos del mismo eje oscilante. Se quitó el pesado armazón de arriba a la izquierda del dibujo. El pilar del eje oscilante se apoya en la caja de válvulas junto al cilindro. Se añadieron el cojinete del eje, el soporte bajo el cilindro y el suelo. El eje oscilante se movió un poco a la derecha de donde lo dibujó Brown, lo que alarga un poco el brazo, así que la línea sale más recta. El dibujo muestra la palanca en lo más bajo de su oscilación. Oscila de forma pareja, como la haría la manivela de la máquina.",
  text: "Una disposición de movimiento paralelo para máquinas marinas de balancín lateral. Las barras paralelas conectadas con las bielas laterales de los balancines o palancas laterales están conectadas también con brazos de radio cortos sobre un eje oscilante que trabaja en cojinetes fijos."
});
