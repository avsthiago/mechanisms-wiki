M507.tr(34, {
  title: "Engranaje interior y piñón",
  lede: "Un engranaje pequeño gira dentro de un anillo grande que tiene los dientes por dentro. Los dos giran en el mismo sentido. Se tocan más dientes a la vez, así que la transmisión puede empujar con más fuerza sin romper un diente.",
  alt: "Un anillo grande con dientes en el borde interior, sujeto por tres rodillos sobre una placa vertical. Dentro, cerca del borde izquierdo, hay un engranaje pequeño con los dientes encajados en los del anillo. Una franja roja marca el anillo.",
  parts: {
    drive: { name: "Piñón", note: "El engranaje pequeño que mueve al otro. En una máquina de verdad lo haría girar un motor. Piñón es el nombre del engranaje más pequeño de una pareja." },
    driven: { name: "Engranaje grande", note: "Un anillo con dientes por dentro, o un engranaje normal cuando cambias el control. Fíjate en la franja roja para ver hacia dónde gira." }
  },
  controls: { kind: { label: "Engranaje grande", options: { ring: "Anillo interior", gear: "Engranaje exterior" } } },
  readouts: { in: "Piñón", out: "Engranaje grande" },
  how: [
    "El engranaje pequeño, llamado piñón, gira. Sus dientes empujan los dientes de la parte interior del anillo, así que el anillo también gira. Los dos van en el mismo sentido. Un signo menos en el indicador significaría el otro sentido.",
    "El anillo se curva alrededor del piñón, así que los dos bordes se mantienen cerca durante más tiempo. Así hay más dientes en contacto a la vez. Cada diente soporta menos carga, de modo que dientes del mismo tamaño pueden transmitir más fuerza.",
    "Prueba Anillo interior, luego Engranaje exterior. El piñón y el engranaje grande conservan su tamaño y su velocidad, pero el engranaje exterior gira en sentido contrario. Fíjate en la franja roja."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown solo muestra el anillo y el piñón. La placa, los tres rodillos que sujetan el anillo, los tamaños y el número de dientes son inventados. El engranaje exterior se añadió para comparar el sentido de giro.",
  values: {},
  text: "Un engranaje recto de dentado interior y un piñón. Con los engranajes rectos ordinarios (como los representados en el 24) el sentido de rotación es opuesto; pero con el engranaje de dentado interior los dos giran en el mismo sentido; y con la misma resistencia del diente los engranajes pueden transmitir mayor fuerza, porque hay más dientes engranados."
});
