M507.tr(33, {
  title: "Engranajes elípticos",
  lede: "Dos engranajes ovalados se mueven uno al otro. El primero gira a ritmo constante, pero el segundo se acelera y se frena dos veces en cada vuelta. Las máquinas lo usaban cuando una pieza debía moverse rápido en un momento y despacio en el siguiente.",
  alt: "Dos engranajes ovalados, uno junto al otro, sobre una placa vertical, con los dientes encajados. El de la izquierda está de pie y el de la derecha está tumbado. El engranaje de la izquierda mueve al otro, y una franja roja marca el de la derecha.",
  parts: {
    drive: { name: "Engranaje motriz", note: "Un engranaje ovalado que gira a una velocidad constante. En una máquina de verdad lo haría girar un motor o una rueda hidráulica." },
    driven: { name: "Engranaje conducido", note: "Un engranaje ovalado de la misma forma. Fíjate en su franja roja. Se adelanta y luego se retrasa, dos veces en cada vuelta." }
  },
  controls: { shape: { label: "Forma del engranaje", options: { round: "Casi redondo", oval: "Ovalado", long: "Muy alargado" } } },
  readouts: { in: "Motriz", out: "Conducido" },
  how: [
    "El engranaje azul gira a ritmo constante. Ahora fíjate en la franja roja del engranaje naranja. Se adelanta y luego se retrasa, dos veces en cada vuelta. Aun así, los dos engranajes terminan cada vuelta completa a la vez. Un signo menos en el indicador significa el otro sentido.",
    "El motivo está en el lugar donde se tocan los dientes. Cuando un extremo largo del engranaje azul se encuentra con un lado plano del naranja, los dientes azules están lejos de su eje y los naranjas están cerca del suyo. Una palanca larga mueve a una corta, así que el engranaje naranja gira más rápido. Un cuarto de vuelta después ocurre al revés, y el engranaje naranja gira más despacio.",
    "Los dos ejes nunca se mueven. Por eso, donde un engranaje sobresale, el otro tiene que quedar metido en la misma medida. Prueba Casi redondo, luego Muy alargado. Cuanto más alargado es el óvalo, más sube y baja la velocidad."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown dibuja elipses verdaderas, cada una en un eje que pasa por su centro. Dos elipses verdaderas sujetas así no pueden quedar engranadas, por eso los óvalos de aquí tienen una forma algo distinta que sí rueda bien junta. La placa que sujeta los ejes, los tamaños y el número de dientes son inventados. La elección de la forma se añadió para mostrar qué cambia.",
  values: {},
  text: "Engranajes rectos elípticos. Se usan donde se necesita un movimiento giratorio de velocidad variable, y la variación de velocidad la determina la relación entre las longitudes de los ejes mayor y menor de las elipses."
});
