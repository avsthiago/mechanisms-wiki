M507.tr(74, {
  title: "Engranaje cónico con dientes parciales",
  lede: "Un engranaje con dientes solo en parte de su borde hace girar otros dos engranajes, uno después del otro. Cada uno gira un rato y luego espera. Los dos giran en sentidos opuestos, así que el mismo impulso constante da un movimiento de pasos en los dos sentidos.",
  alt: "Dos engranajes cónicos se miran en una línea de eje horizontal, uno a la izquierda y otro a la derecha. Debajo, en un eje vertical, hay un engranaje cónico con dientes solo en la mitad de su borde. Su mitad dentada engrana con el engranaje de la derecha, y su mitad lisa pasa bajo el de la izquierda.",
  parts: {
    drive: { name: "Engranaje con dientes parciales", note: "Gira todo el tiempo. Solo una parte de su borde tiene dientes; el resto está recortado y liso. Fíjate en el diente rojo: es el primero que engancha." },
    left: { name: "Engranaje de la izquierda", note: "Gira solo mientras la parte dentada pasa bajo él. El resto del tiempo está quieto." },
    right: { name: "Engranaje de la derecha", note: "Recibe la parte dentada media vuelta después que el de la izquierda. Gira en sentido contrario." }
  },
  controls: { k: { label: "Dientes del engranaje de abajo", options: { third: "Un tercio", half: "La mitad", two: "Dos tercios" } } },
  readouts: { in: "Engranaje motor", l: "Engranaje de la izquierda", r: "Engranaje de la derecha" },
  how: [
    "El engranaje de abajo gira a velocidad constante. Solo una parte de su borde tiene dientes. Mientras la parte dentada pasa bajo el engranaje de la derecha, este gira. Cuando sigue hacia el de la izquierda, gira el de la izquierda y el de la derecha se detiene.",
    "Los dos engranajes laterales tocan el de abajo en lados opuestos. Allí el borde se mueve en un sentido bajo el engranaje de la derecha y en el otro bajo el de la izquierda. Por eso los dos engranajes giran en sentidos opuestos. Un engranaje que no está siendo movido se queda quieto por un pequeño rozamiento en su eje.",
    "El primer diente encuentra al engranaje que espera un poco antes de la mitad del engrane, y el último lo suelta un poco después. Así, cada engranaje gira algo más de lo que sugiere solo la parte dentada. Prueba Un tercio, luego Dos tercios. Fíjate en cuándo los dos engranajes descansan y cuándo giran los dos a la vez."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El soporte, los tamaños y el número de dientes son inventados. Las otras cantidades de dientes se añaden para comparar. Los engranajes en reposo se sujetan por rozamiento en sus ejes, no por un seguro. Un engranaje con dientes parciales de verdad suele tener el primer diente recortado, o un aro de bloqueo, para empezar con más suavidad. Aquí el primer diente pone en marcha el engranaje que espera a toda velocidad de golpe.",
  text: "Se da un movimiento rotatorio intermitente uniforme, en sentidos opuestos, a los engranajes cónicos A y B, por medio del engranaje cónico mutilado C."
});
