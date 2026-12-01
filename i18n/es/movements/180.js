M507.tr(180, {
  title: "Sargento de banco simple",
  lede: "Una mordaza curva gira sobre un tornillo junto a una tira fija. Empuja una tabla hacia abajo entre ellas y la tabla hace girar la mordaza al tocarla. La mordaza aprieta entonces la tabla contra la tira y la deja quieta.",
  alt: "Una tira fija alta a la izquierda. Junto a ella, una tabla de pie. A la derecha, una mordaza naranja curva con forma de gancho, sujeta por un tornillo redondo grande. El borde interior de la mordaza toca la tabla.",
  parts: {
    drive: { name: "Pieza lateral fija", note: "Una tira atornillada al banco. No se mueve. La tabla se presiona contra ella." },
    driven: { name: "Mordaza curva", note: "Solo puede girar sobre su tornillo. Su borde interior es curvo, así que se acerca a la tira al girar en un sentido. Fíjate en el punto rojo." },
    out: { name: "Tabla", note: "La madera que se sujeta. Al empujarla hacia abajo hace girar la mordaza. Cuando la mordaza la aprieta, no puede ir más lejos." },
    crank: { name: "Tornillo pivote", note: "El único punto fijo de la mordaza. La mordaza gira alrededor de él, y nada más la sujeta." }
  },
  controls: { wood: { label: "Tabla", options: { thin: "Delgada", mid: "Media", thick: "Gruesa" } } },
  readouts: { depth: "Empujada", turn: "Giro de la mordaza" },
  how: [
    "Empuja la tabla hacia abajo. Su esquina inferior se desliza por el borde curvo de la mordaza y la empuja. La mordaza solo puede girar sobre su tornillo, así que se aparta para dejar pasar la tabla.",
    "Cuando la tabla ha pasado la parte más estrecha de la curva, la mordaza se queda girada y presiona la tabla, con ayuda de un resorte suave. Una tabla más gruesa hace girar más la mordaza, y su extremo inferior se cierra hasta que la tabla no puede bajar más. Si tiras de la tabla hacia arriba, la mordaza gira de vuelta hacia la tira, así que el agarre se aprieta más.",
    "Prueba la tabla delgada, luego la gruesa. Mira hasta dónde entra cada una antes de quedar sujeta, y cuánto gira la mordaza."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown muestra la tira, la mordaza y el tornillo, vistos desde arriba. El contorno de la mordaza está calcado del dibujo. La tabla, la placa de apoyo, las opciones de grosor y la profundidad de la tabla son inventadas. La mordaza tiene un resorte suave para que descanse contra la tira cuando está vacía. El contacto se calcula con exactitud a partir del contorno de la mordaza y los bordes de la tabla.",
  values: { " deg": " grados" },
  text: "Esto solo difiere del 174 en que consta de un único sargento con pivote que actúa junto con una pieza lateral fija."
});
