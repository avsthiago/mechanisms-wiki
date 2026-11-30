M507.tr(275, {
  title: "Tornillo sin fin y cremallera",
  lede: "Un tornillo está sobre un eje vertical junto a una barra recta con dientes, llamada cremallera. Cuando el tornillo gira, su rosca empuja los dientes y la cremallera se desliza hacia arriba o hacia abajo a lo largo de su longitud. Gira el tornillo al otro lado y la cremallera vuelve.",
  alt: "Una barra alta y plana con dientes en el borde derecho está de pie. A su lado, una rosca de tornillo se enrolla en un eje vertical, con la rosca encajada entre los dientes de la barra.",
  parts: {
    worm: { name: "Tornillo sin fin", note: "Un tornillo sobre un eje vertical, llamado tornillo sin fin. Gira. Fíjate en la franja roja de su eje." },
    rack: { name: "Cremallera", note: "Una barra alta con dientes en un borde. La rosca queda entre sus dientes. Se desliza arriba y abajo, pero no puede girar. Fíjate en la marca roja." }
  },
  controls: { starts: { label: "Tornillo sin fin", options: { "1": "Una rosca", "2": "Dos roscas" } } },
  readouts: { t: "Tornillo sin fin", x: "Cremallera" },
  speed: { label: "Velocidad de giro", unit: " por min" },
  how: [
    "El tornillo gira sobre su eje. La rosca se enrolla en él como la rosca de un perno. Queda en un hueco entre dos dientes de la cremallera. Cuando el tornillo gira, la rosca se desplaza a lo largo del eje, así que empuja un diente y la cremallera se mueve.",
    "En una vuelta del tornillo, la rosca avanza la distancia de una rosca a la siguiente. Es la misma distancia que hay de un diente al siguiente. Así que una vuelta mueve la cremallera un diente. Una cremallera es una buena manera de convertir un giro en un empuje recto, lento y fuerte.",
    "El tornillo gira unas cuantas vueltas en un sentido y luego otras tantas en el otro. Prueba Una rosca y luego Dos roscas. Con dos roscas, cada vuelta mueve la cremallera dos dientes. El tornillo gira lo mismo, pero la cremallera avanza el doble."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El tornillo sin fin y la cremallera son como en el dibujo. La placa de detrás, los dos cojinetes, el carril por el que se desliza la cremallera, los tamaños y el número de dientes son inventados. El tornillo gira de ida y vuelta porque la cremallera no es infinitamente larga. El tornillo sin fin de dos roscas se añadió para comparar.",
  values: { " turns": " vueltas", " mm down": " mm hacia abajo" },
  text: "El movimiento giratorio del tornillo sin fin da un movimiento rectilíneo a la cremallera."
});
