M507.tr(24, {
  title: "Engranajes rectos",
  lede: "Dos engranajes pasan el giro de un eje al siguiente. Los dientes encajan entre sí, así que no pueden resbalar. Si cambias el tamaño de un engranaje, el segundo eje gira más rápido o más despacio.",
  alt: "Dos engranajes planos, uno junto a otro, con los dientes encajados. Cada uno gira en un eje corto que sale de una placa vertical. El engranaje de la izquierda mueve, y una franja roja marca el de la derecha.",
  parts: {
    drive: { name: "Engranaje motriz", note: "En una máquina real lo mueve un motor o una rueda hidráulica. Mueve al otro engranaje." },
    driven: { name: "Engranaje conducido", note: "Sus dientes encajan en los huecos del engranaje motriz. Fíjate en la franja roja para contar sus vueltas." }
  },
  controls: { size: { label: "Engranaje conducido", options: { brown: "Un poco más grande", same: "Del mismo tamaño", big: "El doble de grande", small: "La mitad de grande" } } },
  readouts: { in: "Motriz", out: "Conducido" },
  how: [
    "El engranaje de la izquierda gira de forma constante. Sus dientes empujan los dientes del engranaje de la derecha, así que ese también gira. Los dos engranajes siempre giran en sentidos opuestos. Un signo menos en la lectura significa el otro sentido.",
    "Cada diente del engranaje motriz empuja un diente del conducido más allá del punto de encuentro. Así, un engranaje conducido con el doble de dientes necesita dos vueltas del motriz para dar una. Gira a la mitad de velocidad, pero puede empujar el doble de fuerte.",
    "Prueba Del mismo tamaño, luego El doble de grande, luego La mitad de grande. Fíjate en la franja roja y cuenta cuántas veces da la vuelta."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown muestra solo los dos engranajes. La placa que sostiene los ejes, los tamaños y el número de dientes son inventados. La elección del tamaño del engranaje se añadió para mostrar qué cambia.",
  text: "Engranajes rectos."
});
