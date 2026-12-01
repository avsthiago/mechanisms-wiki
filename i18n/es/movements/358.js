M507.tr(358, {
  title: "Carro movido por un cono helicoidal",
  lede: "Una manivela hace girar un cono con una ranura en espiral, llamado fusée (cono helicoidal). Una cinta enrollada en la ranura tira de un carro a lo largo de una vía. Donde el cono es ancho el carro va rápido, y donde es fino el carro avanza despacio, aunque la manivela gire de forma pareja.",
  alt: "Una manivela hace girar un eje horizontal sujeto en dos cojinetes, con un cono en su extremo. Una cinta enrollada en la ranura en espiral del cono vuelve hasta un brazo de un pequeño carro de cuatro ruedas sobre dos raíles. En el extremo lejano de los raíles, un tambor sobre un pasador vertical sujeta un cordón atado a la parte trasera del carro.",
  parts: {
    crank: { name: "Manivela y eje", note: "Se gira a mano a una velocidad constante. El cono está fijo en el extremo de su eje." },
    fusee: { name: "Cono helicoidal", note: "Un cono con una ranura en espiral cortada alrededor, ancho en el extremo de la manivela y fino en la punta." },
    band: { name: "Cinta", note: "Atada al extremo ancho del cono y enrollada a lo largo de su ranura. Su otro extremo está atado al brazo del carro." },
    carriage: { name: "Carro", note: "Corre sobre dos raíles. La cinta tira de él hacia el cono. Fíjate en cómo cambia su velocidad." },
    drum: { name: "Tambor de resorte", note: "Un tambor con un resorte dentro. Su cordón tira del carro hacia atrás siempre que se suelta la cinta." }
  },
  controls: { body: { label: "La cinta se enrolla en", options: { fusee: "Cono helicoidal", drum: "Tambor liso" } } },
  readouts: { v: "Carro", r: "Radio de la cinta" },
  how: [
    "La manivela gira a una velocidad constante. Cada vuelta enrolla una espira de cinta en el cono y acerca el carro. Al enrollarse, la cinta sube por la ranura, desde el extremo ancho hacia la punta fina.",
    "Una vuelta recoge tanta cinta como la distancia alrededor de la ranura en ese punto. Alrededor del extremo ancho es mucha, así que el carro va rápido. Alrededor de la punta fina es poca, así que el carro avanza despacio. La velocidad del carro sigue el tamaño del cono donde está la cinta. Cuando la cinta se vuelve a soltar, el tambor de resorte tira del carro hacia atrás.",
    "Mira cómo las dos lecturas suben y bajan juntas. Luego prueba Tambor liso. Ahora la cinta siempre se enrolla con el mismo tamaño, así que el carro se mueve casi a una velocidad constante."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown no muestra qué hace volver el carro, así que se añadieron el tambor de resorte y su cordón. Los raíles, el brazo del carro, los tamaños y el número de vueltas de la ranura son inventados. El carro de Brown tiene una rueda en cada eje; este tiene dos, para poder apoyarse en dos raíles. El tambor liso es un extra para comparar.",
  text: "Traslación de un carro, hecha variable por una fusée (cono helicoidal) según la variación del diámetro donde actúa la cinta."
});
