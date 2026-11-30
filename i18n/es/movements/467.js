M507.tr(467, {
  title: "Gato hidráulico",
  lede: "Un gato para levantar cargas pesadas con agua. El ariete del centro está quieto, y el cilindro se desliza hacia arriba sobre él, llevando una garra. Una pequeña bomba de mano empuja agua al cilindro por encima del ariete, y un tornillo la deja salir otra vez.",
  alt: "Un gato cortado por la mitad. Una base hueca en forma de caja contiene agua. Sobre ella hay un ariete grueso, y sobre el ariete se desliza un cilindro con una copa arriba y una garra en forma de gancho en un lado. A la izquierda, una palanca corta de mano acciona una pequeña bomba sobre la base.",
  parts: {
    pump: { name: "Palanca y émbolo de la bomba", note: "Al mecer la palanca se mueve un pequeño émbolo arriba y abajo. Cada empujón hacia abajo envía un poco de agua al gato." },
    cyl: { name: "Cilindro y garra", note: "Se desliza hacia arriba sobre el ariete. La carga se apoya en la copa de arriba o en la garra del lado." },
    ram: { name: "Ariete y base", note: "El ariete está quieto sobre la base hueca. Un tubo sube por su centro para llevar el agua al espacio de encima." },
    screw: { name: "Tornillo de descenso", note: "Un tornillo abajo con una cabeza de aletas. Mira cómo gira cuando se baja la carga: abre un agujero para que el agua vuelva a la base." }
  },
  speed: { label: "Bombeo", unit: " golpes/min" },
  controls: { vo: { label: "Tornillo de descenso abierto", presets: { "1": "Una rendija", "2": "Un poco", "5": "Del todo" } } },
  closed: "Gato",
  readouts: { lf: "Altura", nk: "Golpes" },
  how: [
    "Mira cómo se mece la palanca de la izquierda arriba y abajo. Su émbolo saca agua de la base y la empuja por el tubo del centro del ariete. El agua llena el espacio entre la parte superior del ariete y la parte superior del cilindro, y empuja el cilindro hacia arriba.",
    "El émbolo es delgado y el ariete es grueso, así que cada golpe levanta el cilindro solo un poquito. Eso es lo que lo hace fuerte. El pequeño empuje sobre el émbolo se reparte sobre la parte superior del ariete, que es mucho mayor, así que el cilindro es empujado hacia arriba con mucha más fuerza.",
    "Cuando el cilindro está alto, se gira el tornillo de abajo y el agua vuelve a la base. Prueba Una rendija, luego Del todo, y compara con qué suavidad baja la carga. Elige Cerrado para ver el gato como es por fuera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Está cortado por la mitad y el agua se muestra de azul pálido, con puntos en movimiento donde fluye. La forma en que la bomba encaja en la base, el soporte de la palanca y los tubos dentro de la base son inventados. El dibujo de Brown muestra también un mango largo en el lado del cilindro; aquí se toma como un asa para llevar el gato. Las válvulas de la bomba se han dejado fuera. Todos los tamaños son inventados, y el cilindro sube según el volumen de agua que entra, sin fugas.",
  values: { " cm": " cm", "Letting down": "Bajando" },
  text: "Gato hidráulico de Robertson. En este, el ariete está fijo sobre una base hueca y el cilindro con la garra unida se desliza sobre él. La bomba toma el agua de la base hueca y la fuerza por un tubo en el ariete hasta el cilindro, y así lo eleva. En el fondo del tubo hay una válvula accionada por un tornillo de mariposa para dejar volver el agua y bajar la carga tan gradualmente como se desee."
});
