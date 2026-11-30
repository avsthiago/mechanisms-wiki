M507.tr(85, {
  title: "Mazo para machacar mineral",
  lede: "Una varilla vertical y pesada es levantada por unos brazos curvos de un eje que gira, y luego se deja caer. Cae por su propio peso y golpea la roca de abajo. Molinos como este machacaban mineral para sacar el metal.",
  alt: "Un armazón alto con la parte de atrás curva. A su izquierda, una varilla vertical con un pie pesado en forma de campana se desliza en dos guías. Un bloque pequeño sobresale de la varilla, y dos brazos curvos de un eje que hay a su lado lo enganchan por debajo, por turnos.",
  parts: {
    shaft: { name: "Eje motor y levas", note: "El eje gira todo el tiempo. Sus brazos curvos, llamados levas, enganchan el bloque de la varilla por debajo y la levantan." },
    stamp: { name: "Mazo", note: "Una varilla pesada con un pie grueso. Se desliza hacia arriba y hacia abajo en dos guías del armazón." },
    tappet: { name: "Bloque de levantamiento", note: "Un bloque fijo a la varilla, llamado seguidor. Fíjate en cómo la leva se desliza bajo él, lo levanta y luego se escapa." },
    die: { name: "Yunque", note: "El bloque duro sobre el que cae el mazo. El mineral que se va a machacar está encima." }
  },
  controls: { n: { label: "Levas en el eje", options: { "1": "Una", "2": "Dos", "3": "Tres" } } },
  readouts: { t: "Eje", b: "Golpes" },
  how: [
    "El eje gira en el sentido de las agujas del reloj. Una leva llega por debajo del bloque de la varilla y levanta todo el mazo. Luego la punta de la leva se escapa de debajo del bloque.",
    "Ahora nada sostiene el mazo, así que cae por su propio peso y golpea el yunque con un estruendo. Se queda ahí hasta que llega la siguiente leva. El borde de la leva es curvo, así que empuja la varilla recto hacia arriba, a un ritmo constante, sin empujarla de lado.",
    "Cada leva da un golpe en cada vuelta del eje. Prueba una leva, luego tres, y cuenta los golpes en una vuelta."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El yunque, el cojinete que sostiene el eje, la forma de las levas, los tamaños y el peso del mazo son inventados. El bloque está delante de la varilla para que las levas puedan pasar a su lado. Una y tres levas se añadieron para comparar.",
  values: { " turns": " vueltas" },
  text: "Se da un movimiento rectilíneo alternativo intermitente a la varilla, A, por la rotación continua del eje que lleva las dos levas, que actúan sobre la saliente, B, de la varilla y así la levantan. La varilla cae por su propio peso. Se usa para machacadores o pulverizadores de mineral, y para martillos."
});
