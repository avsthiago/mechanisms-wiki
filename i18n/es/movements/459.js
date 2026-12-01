M507.tr(459, {
  title: "Elevador de pozo movido por el viento",
  lede: "Una rueda de viento hace girar un tornillo que cuelga entre dos ruedas dentadas. El tornillo mueve una rueda cada vez, así que un cubo sube enrollado mientras el otro baja. Cada cubo que llega arriba golpea una palanca, que lanza el tornillo hacia la otra rueda y manda los cubos en sentido contrario.",
  alt: "Una rueda de viento plana sobre un eje vertical. Más abajo, el eje lleva un tornillo que cuelga entre dos ruedas con clavijas alrededor. Una cuerda pasa por una polea detrás de cada rueda y sostiene un cubo en cada extremo, uno cerca de arriba junto a un canal y otro abajo en un pozo. Debajo del tornillo, una palanca de tres brazos gira bajo un pequeño bloque deslizante que sostiene el extremo inferior del tornillo.",
  parts: {
    wind: { name: "Rueda de viento y tornillo", note: "El viento hace girar la rueda plana de arriba, siempre en el mismo sentido. Su eje lleva un tornillo, también llamado tornillo sin fin. Una unión floja sobre el tornillo deja que su extremo inferior se balancee un poco a la izquierda o a la derecha." },
    wheel: { name: "Ruedas helicoidales", note: "Dos ruedas con clavijas, una a cada lado del tornillo. El tornillo empuja las clavijas de la rueda contra la que se inclina. Detrás de cada rueda hay una polea fija. Fíjate en las marcas rojas." },
    bucket: { name: "Cubos y cuerda", note: "Una cuerda pasa por las dos poleas con un cubo en cada extremo. Cuando un cubo sube, el otro tiene que bajar." },
    tappet: { name: "Palanca de choque", note: "Una palanca con tres brazos. Un cubo que sube levanta uno de los brazos laterales. El brazo pesado de arriba se vuelca entonces hacia el otro lado y empuja el escalón. Fíjate en su clavija roja." },
    step: { name: "Escalón deslizante", note: "Un pequeño bloque que sostiene el extremo inferior del tornillo. Se desliza a izquierda o derecha, y lleva el tornillo de una rueda a la otra." }
  },
  speed: { label: "Rueda de viento" },
  readouts: { rpm: "Rueda de viento", drive: "El tornillo mueve", h: "Cubo izquierdo" },
  how: [
    "Mira el tornillo entre las dos ruedas naranjas. Se inclina hacia una de ellas, y su rosca empuja hacia abajo las clavijas de esa rueda. La rueda hace girar su polea y enrolla la cuerda. Un cubo sube lleno y el otro baja vacío.",
    "Cerca de la parte superior el cubo se engancha en un gancho, se vuelca y vierte el agua en el canal. También levanta un brazo de la palanca amarilla, llamada palanca de choque. Cuando el brazo pesado de arriba pasa por la vertical, se cae hacia el otro lado. Su clavija roja empuja el escalón morado hacia el otro lado, y el tornillo se lanza hacia la otra rueda.",
    "La rueda de viento nunca cambia de sentido. Pero ahora el tornillo empuja hacia abajo las clavijas de la otra rueda, al lado opuesto de la cuerda, así que la cuerda corre en sentido contrario. Fíjate en la palanca de choque cada vez que llega un cubo. Luego aumenta el viento con el deslizador de velocidad y mira cómo los cubos cambian antes."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown no muestra el pozo, cómo se vuelca el cubo, ni cómo termina la palanca de choque su giro cuando el tornillo la ha soltado. Aquí un gancho en cada canal vuelca el cubo, el brazo de arriba de la palanca es pesado y se cae por su propio peso, y su clavija tiene algo de holgura en el escalón. El tornillo también empuja un poco una rueda al deslizarse entre dos clavijas. El pozo, los canales, el tablero de atrás, el número de clavijas y todos los tamaños son inventados.",
  values: { "left": "izquierda", "right": "derecha", "none": "ninguna" },
  text: "Elevador alternativo para pozos. La parte superior representa una rueda de viento horizontal sobre un eje que lleva una rosca en espiral. El acoplamiento de este último permite una pequeña vibración, para que actúe sobre una rueda helicoidal cada vez. Detrás de las ruedas helicoidales hay poleas por las que pasa la cuerda que lleva un cubo en cada extremo. En el centro hay una palanca de choque vibrante, contra la cual golpea el cubo en su ascenso, y que, por medio de un brazo en el escalón donde se apoyan la espiral y el eje, desplaza la espiral de una rueda a la otra, de modo que el cubo que ha entregado su agua es bajado y el otro subido."
});
