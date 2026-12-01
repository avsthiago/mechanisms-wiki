M507.tr(149, {
  title: "Levas y palancas",
  lede: "Dos levas ovaladas giran juntas sobre un eje. Cada una empuja una palanca larga hacia arriba y hacia abajo, y la palanca mueve una varilla. El eje gira y gira, mientras las varillas se deslizan hacia arriba y hacia abajo.",
  alt: "Dos palancas largas fijas por un extremo a un pasador de la izquierda. En el otro extremo cada palanca tiene una rueda pequeña apoyada en una leva ovalada. Una leva ovalada alta y una leva ovalada ancha están en el mismo eje. Cerca del pasador, una varilla vertical cuelga de cada palanca y se desliza por dos guías.",
  parts: {
    cam: { name: "Levas ovaladas", note: "Dos placas ovaladas en un eje. El eje no está en el medio de cada óvalo, así que el borde se mueve hacia dentro y hacia fuera mientras gira." },
    lever: { name: "Palancas", note: "Cada palanca oscila sobre un pasador en su extremo izquierdo. Descansa sobre su leva por su propio peso, así que sube y baja con el borde de la leva." },
    roller: { name: "Ruedas", note: "Una rueda pequeña en el extremo de cada palanca. Rueda por la leva. Fíjate en ella: sube y baja una vez por cada vuelta." },
    rod: { name: "Varillas", note: "Cada varilla cuelga de su palanca y se desliza recta hacia arriba y hacia abajo en dos guías. La palanca oscila en un arco, así que el pasador de la varilla se desliza por una ranura de la palanca." }
  },
  controls: { oval: { label: "Forma de las levas", options: { "0.35": "Casi redonda", "1": "Media", "1.3": "Alargada" } } },
  readouts: { up: "Varilla de arriba", lo: "Varilla de abajo" },
  how: [
    "Mira la rueda de cada palanca. Está sobre el borde de una leva ovalada. El eje está a un lado de cada óvalo, así que cuando la leva gira, su borde sube y baja bajo la rueda.",
    "Cuando el borde sube, levanta la rueda y la palanca oscila hacia arriba. Cuando el borde baja, la palanca vuelve a caer por su propio peso. La varilla cuelga de la palanca, así que sube y baja con ella. Las dos levas apuntan en direcciones distintas, así que las dos varillas no se mueven a la vez.",
    "Girar en un solo sentido a velocidad constante da varillas que suben y bajan una y otra vez. Prueba Casi redonda, Media y Alargada, y fíjate en cuánto se mueve cada varilla."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Los tamaños, las formas exactas de los óvalos, el eje, el pasador, la placa de atrás, las guías y la base son inventados. Las dos levas están una al lado de la otra en el eje para que cada palanca tenga la suya. Las palancas se mantienen sobre las levas solo por su peso. Brown dibuja las varillas como si estuvieran fijas a las palancas, pero una varilla que se mantiene vertical no puede estar fija a una palanca que oscila en un arco, así que el pasador de cada varilla se desliza en una ranura. Las alturas de las palancas se calculan exactamente a partir de las formas de las levas. Con las levas alargadas, el borde a veces sube junto a la rueda, y entonces la palanca descansa en la leva un momento. La elección de la forma de la leva se añadió para comparar.",
  text: "El movimiento circular uniforme se convierte, por medio de las levas que actúan sobre las palancas, en movimientos rectilíneos alternativos de las varillas unidas."
});
