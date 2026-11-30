M507.tr(25, {
  title: "Engranajes cónicos",
  lede: "Dos engranajes con dientes inclinados giran el movimiento en una esquina. Aquí un eje vertical mueve uno horizontal. Cuando los dos engranajes son del mismo tamaño se llaman engranajes de inglete.",
  alt: "Un engranaje cónico en un eje vertical engrana con un engranaje cónico en un eje horizontal, en ángulo recto. El eje vertical cuelga de un brazo de un soporte en forma de L, y el eje horizontal termina en el poste del soporte, con un puntero rojo cerca de su extremo.",
  parts: {
    drive: { name: "Engranaje motriz", note: "En el eje vertical. Es el que mueve. La franja oscura de su eje muestra que gira." },
    driven: { name: "Engranaje conducido", note: "Sus dientes inclinados encajan en los dientes del engranaje motriz, en ángulo recto con él." },
    out: { name: "Eje conducido", note: "El eje horizontal, movido por el engranaje conducido. Fíjate en el puntero rojo para ver a qué velocidad va." }
  },
  controls: { pair: { label: "Tamaños de los engranajes", options: { mitre: "Iguales (inglete)", down: "El grande mueve al pequeño", up: "El pequeño mueve al grande" } } },
  readouts: { in: "Vertical", out: "Horizontal" },
  how: [
    "Cada engranaje está tallado en pendiente, como una rodaja del lado de un cono. Los dientes de uno encajan en los dientes del otro donde las dos pendientes se tocan. Así, el eje vertical hace girar el eje horizontal, en ángulo recto con él.",
    "Imagina cada pendiente prolongada hacia dentro hasta llegar a un punto. Los dos puntos se encuentran en el mismo sitio, donde se cruzarían los dos ejes. Eso hace que los dientes rueden con suavidad uno sobre otro. Los engranajes iguales tienen cada uno una pendiente de medio ángulo recto, como los cortes que se juntan en la esquina de un marco de cuadro. Ese corte se llama inglete.",
    "Con engranajes iguales, los dos ejes giran a la misma velocidad. Un engranaje grande que mueve a uno de la mitad de su tamaño lo hace girar el doble de rápido. Prueba Iguales, luego El grande mueve al pequeño, luego El pequeño mueve al grande, y fíjate en el puntero rojo."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown dibuja un par de tamaño casi igual. El soporte, los tamaños, el número de dientes y los dos pares desiguales son inventados.",
  text: "Engranajes cónicos. Los de diámetros iguales se llaman \"engranajes de inglete\"."
});
