M507.tr(177, {
  title: "Desacoplar máquinas, segunda forma",
  lede: "Una clavija de un brazo de manivela hace girar un segundo brazo de manivela a través de una ranura de un anillo. Gira el anillo para que la ranura apunte a lo largo del brazo y los dos brazos giran juntos. Gíralo de lado y la clavija se desliza por la ranura, así que el segundo brazo se queda quieto.",
  alt: "Un brazo de manivela largo con un buje redondo en un extremo y un disco con ranura en el otro. La ranura cruza el brazo, con dos líneas guía curvas arriba y dos abajo. Una clavija de un brazo motor delgado está en la ranura.",
  parts: {
    drive: { name: "Manivela motriz", note: "El brazo que mueve siempre la máquina. Lleva la muñequilla y no tiene anillo propio." },
    driven: { name: "Manivela movida", note: "El brazo largo con el anillo en su extremo. Gira solo cuando la muñequilla empuja la ranura." },
    wrist: { name: "Muñequilla", note: "La clavija del brazo motor. Está en la ranura del anillo. Fíjate en ella." },
    ring: { name: "Anillo con ranura", note: "Un disco con una ranura recta que lo cruza. Se puede girar en el extremo del brazo movido. La ranura decide si la clavija empuja el brazo o se desliza por ella." }
  },
  controls: { ring: { label: "Anillo", options: { coupled: "Acoplado", uncoupled: "Desacoplado" } } },
  readouts: { d: "Motriz", v: "Movido", r: "Anillo" },
  how: [
    "El brazo motor gira todo el tiempo. Su clavija está en la ranura del anillo, en el extremo lejano del brazo movido. Con la ranura a lo largo del brazo, la clavija se apoya en el lado de la ranura y empuja el brazo. Los dos brazos giran juntos.",
    "Ahora gira el anillo un cuarto de vuelta. La ranura queda cruzada al brazo, en la misma dirección en que viaja la clavija. La clavija corre por la ranura y sale por el otro extremo. El brazo movido no se mueve, así que la máquina queda desacoplada.",
    "Prueba Acoplado y mira cómo el brazo movido recoge la clavija y gira. Luego prueba Desacoplado y mira cómo se detiene. El anillo solo puede girar mientras la clavija está dentro, así que espera a que la clavija dé la vuelta."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown no muestra el brazo motor; se añadió uno sencillo. El eje, el cojinete, el soporte, el disco bajo el anillo y todas las medidas son inventados. Brown no dice cómo se sujeta el anillo, así que simplemente descansa sobre el disco. Las líneas guía dobles del anillo están pintadas. El anillo solo puede girar mientras la clavija está dentro.",
  values: { "Turning": "Girando", "Waiting": "Esperando", "Coupled": "Acoplado", "Uncoupled": "Desacoplado" },
  text: "Dispositivo para desacoplar máquinas. La muñequilla fijada en un brazo de la manivela (no mostrado) comunica movimiento al brazo de la manivela que está representado, cuando el anillo de este tiene su ranura en la posición mostrada en el 176. Pero cuando se gira el anillo para llevar la ranura a la posición mostrada en el 177, la muñequilla pasa por la ranura sin hacer girar la manivela a la que está unido dicho anillo."
});
