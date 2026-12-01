M507.tr(101, {
  title: "Barra oscilante con ranura",
  lede: "Una barra larga cuelga de un pivote en lo alto y oscila de lado a lado. Un pasador de una barra horizontal recta está en una ranura de la barra oscilante. Al moverse la barra oscilante, empuja la barra horizontal de ida y vuelta en línea recta.",
  alt: "Un techo arriba con un pivote debajo. Una barra larga cuelga del pivote y está inclinada. A mitad de camino tiene una ranura ovalada. Una barra redonda horizontal va de izquierda a derecha por dos guías, y un pasador suyo está en la ranura.",
  parts: {
    arm: { name: "Barra oscilante", note: "Cuelga del pivote de arriba y oscila como un péndulo. La ranura cerca de su extremo inferior sujeta el pasador. Su larga cola bajo la ranura es el mango." },
    pin: { name: "Pasador", note: "Fijado a la barra horizontal, está en la ranura. Míralo. Es empujado de lado, y sube y baja por la ranura mientras la barra se inclina." },
    bar: { name: "Barra horizontal", note: "Una barra redonda sujeta por dos guías. Solo puede deslizarse a izquierda y derecha. Las bandas oscuras te ayudan a verla moverse." }
  },
  controls: { a: { label: "Amplitud del vaivén", presets: { "12": "Pequeña", "22": "Media", "35": "Grande" } } },
  readouts: { x: "Barra", t: "Oscilación", v: "Velocidad" },
  how: [
    "La parte de arriba de la barra larga está fijada a un pivote, así que su parte de abajo oscila de lado a lado. El pasador es parte de la barra horizontal y tiene que quedarse en la ranura. Las guías dejan que la barra horizontal se mueva solo a izquierda y derecha.",
    "Cuando la barra larga se inclina, la ranura empuja el pasador de lado. El pasador también tiene que deslizarse por la ranura, porque la ranura se aleja del pivote al inclinarse. La barra se mueve un poco más rápido cuando la barra larga está muy inclinada. Es más lenta cuando la barra larga cuelga recta hacia abajo.",
    "Prueba Pequeña, luego Grande. Con una oscilación pequeña la barra se mueve casi a un ritmo parejo. Con una grande, la lectura de la velocidad cambia más del centro a los extremos."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown no muestra qué mueve la barra larga, así que el modelo la balancea de un lado a otro por su mango. El techo, la placa del pivote, los colgadores, las guías y todas las medidas son inventados. La barra horizontal está dibujada redonda. Los distintos tamaños de oscilación se añadieron para comparar.",
  text: "Movimiento rectilíneo de la barra horizontal, mediante una barra vibrante con ranura colgada desde arriba."
});
