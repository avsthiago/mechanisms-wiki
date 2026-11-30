M507.tr(96, {
  title: "Leva en forma de corazón",
  lede: "Una placa con forma de corazón gira a velocidad constante. Un rodillo se apoya en su borde y empuja una barra hacia fuera, y luego la deja volver. La barra se mueve a una velocidad constante en cada sentido.",
  alt: "Una placa plana con forma de corazón sobre un eje, con la punta a la izquierda y una hendidura a la derecha. Círculos y líneas punteados pálidos cubren la placa. Una rueda pequeña en el extremo de una barra recta se apoya en la hendidura. La barra va hacia la derecha por dos guías, y un resorte tira de ella hacia atrás.",
  parts: {
    cam: { name: "Leva en forma de corazón", note: "Una placa plana con forma de corazón, que gira sobre su centro. Su borde es lo único que toca el rodillo." },
    roller: { name: "Rodillo", note: "Una rueda pequeña en el extremo de la barra. Rueda por el borde de la leva. Míralo: sale y vuelve una vez por cada vuelta." },
    bar: { name: "Barra", note: "Se desliza recta por sus guías. Sale y vuelve mientras el rodillo sigue la leva." },
    spring: { name: "Resorte", note: "Tira de la barra hacia atrás, así que el rodillo siempre se queda en el borde de la leva." }
  },
  controls: { size: { label: "Tamaño del corazón", options: { "40": "Pequeño", "68": "Mediano", "90": "Grande" } } },
  readouts: { pos: "Posición de la barra", vel: "Velocidad de la barra" },
  how: [
    "Mira el rodillo. Empieza en la hendidura de la derecha, donde el borde está más cerca del centro. Al girar la leva, el borde se aleja de forma recta y constante, así que el rodillo es empujado hacia fuera. Media vuelta después, la punta del corazón llega al rodillo, y la barra está lo más lejos que llega.",
    "Luego el borde vuelve hacia dentro con la misma constancia, y el resorte devuelve la barra a su sitio. La ida y la vuelta duran media vuelta cada una, así que la barra se mueve a la misma velocidad todo el tiempo. Solo da la vuelta en cada extremo. La lectura de la velocidad se queda igual, y solo cambia su signo.",
    "Las líneas pálidas muestran cómo dibuja Brown la curva. El empuje se corta en pasos iguales, con un círculo para cada uno. Media vuelta se corta en el mismo número de pasos iguales, con una línea para cada uno. La curva pasa por los cruces. Prueba Pequeño, Mediano y Grande. Un corazón más grande da un empuje más largo, así que la barra va más rápido con el mismo giro."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El rodillo, la barra, las guías, la placa trasera y el eje son inventados. Brown no dice qué mantiene el rodillo sobre la leva, así que se añadió un resorte. El borde de la leva tiene una forma tal que el centro del rodillo se mueve exactamente en línea recta y a velocidad constante. Las líneas pálidas giran con la leva. La elección del tamaño del corazón se añadió para mostrar cómo cambia el empuje.",
  text: "Una leva en forma de corazón. La rotación de la leva con forma de corazón imprime un movimiento de traslación uniforme a la barra horizontal. Las líneas de puntos muestran el modo de trazar la curva de la leva. La longitud del recorrido se divide en un número cualquiera de partes; y desde el centro se describe una serie de círculos concéntricos que pasan por esos puntos. El círculo exterior se divide entonces en el doble de esas divisiones, y se trazan líneas hasta el centro. La curva se dibuja entonces por las intersecciones de los círculos concéntricos y las líneas radiales."
});
