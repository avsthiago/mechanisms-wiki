M507.tr(269, {
  title: "Cremalleras con dientes parciales que mueven un engranaje",
  lede: "Un armazón se desliza con regularidad en un sentido y luego vuelve. Tiene barras cortas con dientes a lo largo de sus bordes de arriba y de abajo, con tramos lisos entre ellas. Un engranaje dentro del armazón gira en un sentido cuando lo empuja una barra de arriba y en el otro cuando lo empuja una de abajo.",
  alt: "Un armazón rectangular largo con una ventana, abierto a la derecha hacia un mango que termina en una placa plana. Unas barras cortas con dientes están espaciadas a lo largo de los bordes de arriba y de abajo de la ventana. Dentro hay un engranaje redondo de cuatro radios, engranado con una barra.",
  parts: {
    frame: { name: "Armazón y barras", note: "Un armazón que se desliza a izquierda y derecha a ritmo constante. Tiene barras cortas con dientes de engranaje, cada una llamada cremallera. Los dientes cubren solo una parte de cada barra." },
    gear: { name: "Engranaje", note: "Un engranaje con dientes por todo el borde. Se queda en un sitio y gira. Fíjate en la franja roja para ver en qué sentido va." },
    handle: { name: "Mango", note: "La barra y la placa de la derecha. Lo que empuje aquí mueve el armazón." }
  },
  readouts: { x: "Armazón", a: "Engranaje" },
  speed: { label: "Carreras del armazón", unit: " por min" },
  how: [
    "El armazón se desliza a ritmo constante. Una barra con dientes del borde de arriba encuentra el engranaje y empuja su parte de arriba hacia un lado, así que el engranaje gira en un sentido. Cuando esa barra se acaba, el engranaje se detiene.",
    "Después, una barra con dientes del borde de abajo llega al engranaje. Empuja la parte de abajo del engranaje en el mismo sentido en que se mueve el armazón, así que ahora el engranaje gira en el otro sentido. El armazón nunca cambia de ritmo. Solo cambia la barra que toca el engranaje.",
    "Fíjate en la franja roja. Gira, se detiene y luego gira hacia atrás, una y otra vez. Las barras están lo bastante separadas para que la de arriba y la de abajo nunca toquen el engranaje a la vez. Eso lo bloquearía."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El engranaje, las barras con dientes y el armazón son como en el dibujo. Las barras están más separadas que en el dibujo, para que la de arriba y la de abajo nunca toquen el engranaje a la vez. La placa de detrás, el estante bajo el armazón, la longitud del mango, el tamaño de los dientes y la longitud de la carrera son inventados.",
  values: {},
  text: "El movimiento rectilíneo continuo del armazón con cremalleras mutiladas da un movimiento giratorio alternativo al engranaje recto."
});
