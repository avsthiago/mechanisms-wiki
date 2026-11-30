M507.tr(55, {
  title: "Dos velocidades con un solo piñón",
  lede: "Un engranaje pequeño mueve dos engranajes mayores que comparten el mismo centro. Uno gira en un sentido, el otro gira en el contrario, y cada uno a su propia velocidad. Así un solo accionamiento da dos velocidades a la vez.",
  alt: "Un anillo grande con dientes en el borde interior. En su centro hay un engranaje normal en el mismo eje. Un engranaje pequeño está entre ellos, a la izquierda, con los dientes encajados en los dos. Una franja oscura marca el engranaje del centro y una franja roja marca el anillo.",
  parts: {
    drive: { name: "Piñón", note: "El engranaje pequeño que mueve. Se queda en un sitio y toca los otros dos engranajes a la vez." },
    driven: { name: "Engranaje interior", note: "Un engranaje normal en el medio, empujado por el exterior del piñón. Fíjate en la franja oscura. Gira en sentido contrario al piñón." },
    ring: { name: "Anillo", note: "Un anillo grande con los dientes por dentro, empujado por el otro lado del piñón. Fíjate en la franja roja. Gira en el mismo sentido que el piñón, pero despacio." }
  },
  controls: { size: { label: "Engranaje interior", options: { small: "Pequeño", mid: "Mediano", big: "Grande" } } },
  readouts: { in: "Piñón", a: "Engranaje interior", c: "Anillo" },
  how: [
    "El engranaje pequeño, llamado piñón, gira a ritmo constante. Sus dientes alcanzan el engranaje interior por un lado y el anillo por el otro. Los dos empiezan a girar, pero en sentidos opuestos. Un signo menos en el indicador significa el otro sentido.",
    "El engranaje interior toca el exterior del piñón, así que gira en contra de él, como dos engranajes cualesquiera uno junto a otro. El anillo rodea el piñón, así que lo arrastra en el mismo sentido. El anillo tiene muchos más dientes que el engranaje interior, así que gira mucho más despacio.",
    "Prueba Pequeño, luego Mediano, luego Grande. El anillo queda igual y gira casi a la misma velocidad. El engranaje interior se frena mucho al crecer. Fíjate en las dos franjas."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown solo muestra los tres engranajes. La placa, el poste que sujeta el piñón, los radios del anillo y su eje hueco, los tamaños y el número de dientes son inventados. La elección del tamaño del engranaje interior se añadió para mostrar cómo fija las velocidades.",
  values: {},
  text: "Diferente velocidad dada a dos engranajes, A y C, en el mismo eje, por el piñón D."
});
