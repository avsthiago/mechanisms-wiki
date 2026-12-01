M507.tr(48, {
  title: "Embrague de garras con engranaje loco",
  lede: "Un engranaje gira todo el tiempo, pero el eje en el que está sigue quieto. Empuja un embrague deslizante contra el engranaje y el eje empieza a girar con él. El motor nunca tiene que pararse.",
  alt: "Un engranaje pequeño, arriba, mueve un engranaje grande que está suelto en un eje. Una mitad dentada de un embrague está fija al engranaje grande. Una segunda mitad dentada se desliza por el eje, movida por una palanca acodada de abajo.",
  parts: {
    drive: { name: "Piñón", note: "El engranaje pequeño que mueve, arriba. Nunca deja de girar." },
    loose: { name: "Engranaje loco", note: "Lo gira el piñón. No está fijo al eje, así que gira por su cuenta. Una mitad del embrague, con dientes cuadrados llamados garras, está fija a su lado." },
    clutch: { name: "Embrague deslizante", note: "La otra mitad del embrague. Se desliza por el eje sobre una chaveta larga, llamada lengüeta, así que siempre gira con el eje." },
    out: { name: "Eje", note: "El eje que se mueve. Fíjate en la franja oscura cerca de su extremo derecho." },
    lever: { name: "Palanca", note: "Empuja el embrague deslizante hacia dentro o lo saca. Un anillo en una ranura deja que el embrague gire mientras la palanca lo sujeta." }
  },
  controls: { clutch: { label: "Embrague", options: { in: "Acoplado", out: "Desacoplado" } } },
  readouts: { in: "Eje motriz", out: "Eje conducido" },
  how: [
    "Un engranaje pequeño, llamado piñón, hace girar el engranaje grande todo el tiempo. El engranaje está suelto en el eje, así que el eje se queda quieto. Una mitad de un embrague está fija al lado del engranaje y gira con él.",
    "La otra mitad se desliza por el eje sobre una chaveta larga. No puede girar en el eje, solo deslizarse. Empújala hacia dentro y sus garras encajan entre las garras de la mitad que gira. Ahora el engranaje, el embrague y el eje giran todos juntos. El engranaje grande gira en sentido contrario al piñón, así que su velocidad lleva un signo menos.",
    "Prueba Acoplado y mira las garras. Esperan punta con punta hasta que los huecos llegan, luego entran, y el eje salta de golpe a toda velocidad. Prueba Desacoplado y el eje se va frenando despacio."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown dibujó dientes redondeados en el embrague; aquí se usan garras cuadradas. En el dibujo el piñón parece estar dentro del borde del engranaje grande, así que aquí engrana en la parte delantera superior del engranaje, que se ve igual desde el frente. Los tamaños, el número de dientes, el soporte y el mango son inventados.",
  values: {},
  text: "Caja de embrague. El piñón de arriba da un movimiento giratorio continuo al engranaje de abajo, al que está unida la mitad del embrague, y los dos giran sueltos en el eje. Cuando se quiere dar movimiento al eje, la otra parte del embrague, que se desliza sobre una chaveta o lengüeta fijada en el eje, se introduce en el engranaje con la palanca."
});
