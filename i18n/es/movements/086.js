M507.tr(86, {
  title: "Rueda de bomba con retén",
  lede: "Un eje que gira todo el tiempo acciona una bomba que tiene que subir y bajar. Una vez por vuelta, un retén engancha la rueda al eje y levanta el cubo de la bomba. Luego la suelta, y el cubo vuelve a caer por su propio peso.",
  alt: "Una rueda con radios en un soporte en forma de A, con una cuerda que cuelga de su lado izquierdo hasta un cubo de bomba dentro de un barril. Una palanca roja está articulada a la rueda. Un brazo del eje la engancha, y un bloque bajo la viga de arriba la suelta de un golpe.",
  parts: {
    cam: { name: "Eje motor y leva", note: "El eje gira todo el tiempo. El brazo fijo a él, llamado leva, llega una vez por vuelta y tira del retén." },
    wheel: { name: "Rueda", note: "Gira suelta sobre el eje. La cuerda está atada a su borde, así que al girar levanta el cubo." },
    catch: { name: "Retén", note: "Una palanca con gancho articulada a la rueda. Fíjate en cómo su gancho agarra la leva y luego se suelta cuando su cola choca con el tope." },
    stop: { name: "Tope", note: "Un bloque fijo bajo la viga. Golpea la cola del retén para que el gancho suelte." },
    rope: { name: "Cuerda", note: "Atada al borde de la rueda. Se enrolla mientras la rueda es arrastrada y se desenrolla cuando el cubo cae." },
    pump: { name: "Varilla y cubo de la bomba", note: "Se desliza hacia arriba y hacia abajo dentro del barril de la bomba. Su peso es lo que hace girar la rueda hacia atrás." }
  },
  controls: { stop: { label: "Tope", options: { left: "Más a la izquierda", drawn: "Como en el dibujo", right: "Más a la derecha" } } },
  closed: "Bomba",
  readouts: { c: "Retén", b: "Cubo", n: "Recorridos" },
  how: [
    "El eje y el brazo que lleva, llamado leva, giran todo el tiempo. La rueda grande está suelta sobre el eje, así que no tiene que seguirlo. Cuando la leva llega, encuentra el gancho del retén rojo y arrastra la rueda. La rueda enrolla la cuerda y levanta el cubo.",
    "Al girar la rueda, la cola del retén sube hasta el tope bajo la viga. El tope empuja la cola hacia atrás, así que el gancho se inclina hacia fuera y se desliza fuera del extremo de la leva. Ahora la rueda está libre. El cubo pesado cae y hace girar la rueda hacia atrás hasta que el cubo descansa abajo. La leva sigue y vuelve a agarrar en su siguiente vuelta.",
    "Prueba a mover el tope más a la izquierda y luego más a la derecha. Fíjate en cuánto sube el cubo antes de que el retén suelte. Elige Cerrada para ver la bomba como se ve por fuera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El barril de la bomba, el segundo soporte detrás de la rueda y la forma de la leva son inventados. Brown dibuja cuerdas a los dos lados de la rueda; aquí una sola cuerda cuelga de la izquierda del borde. Un resorte ligero, que no se muestra, mantiene el retén hacia atrás contra una clavija pequeña de la rueda. La máquina que hace girar el eje se ha dejado fuera. La opción de la posición del tope se añadió para mostrar qué cambia.",
  values: { "Hooked": "Enganchado", "Free": "Libre", "Waiting": "Esperando" },
  text: "Un método para accionar una bomba de vaivén mediante movimiento rotatorio. Una cuerda, que lleva la varilla de la bomba, está unida a la rueda, A, que gira suelta sobre el eje. El eje lleva una leva, C, y tiene un movimiento rotatorio continuo. En cada revolución la leva agarra el retén con gancho, B, unido a la rueda, y lo arrastra, junto con la rueda, y levanta la cuerda hasta que, al chocar el extremo del retén con el tope fijo de arriba, el retén queda suelto, y la rueda es devuelta por el peso del cubo de la bomba."
});
