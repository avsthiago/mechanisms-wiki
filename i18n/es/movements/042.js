M507.tr(42, {
  title: "Engranajes inclinados en ejes cruzados",
  lede: "Dos engranajes se pasan el giro entre ejes que se cruzan en ángulo, uno sobre otro. El engranaje de arriba tiene los dientes inclinados. La inclinación pone sus dientes en línea con los del engranaje de abajo, aunque los dos ejes apunten a lados distintos.",
  alt: "Un engranaje de dientes inclinados en un eje horizontal, visto de canto, descansa sobre un engranaje de dientes rectos. El eje del engranaje de abajo también es horizontal, pero apunta en ángulo, así que se ve más de su lado. Cada eje está sujeto entre dos postes. Un diente del engranaje de arriba es rojo.",
  parts: {
    drive: { name: "Engranaje motriz", note: "El engranaje de arriba. Sus dientes están tallados en diagonal, como parte de una rosca de tornillo." },
    driven: { name: "Engranaje conducido", note: "El engranaje de abajo, en un eje que apunta a otro lado. Sus dientes quedan en línea con los dientes inclinados donde se juntan." },
    tooth: { name: "Diente marcado", note: "Un diente inclinado pintado de rojo. Fíjate cuando baja y se desliza sobre los dientes de abajo." }
  },
  controls: { angle: { label: "Los ejes se cruzan en", options: { half: "Medio ángulo recto", right: "Un ángulo recto" } } },
  readouts: { in: "Motriz", out: "Conducido" },
  how: [
    "El engranaje de arriba gira en un eje horizontal. Sus dientes están tallados en diagonal. El engranaje de abajo está en un eje que apunta a otro lado. Donde los dos se juntan, los dientes inclinados quedan en línea con los de abajo, así que encajan.",
    "Cuando el engranaje de arriba gira, cada diente inclinado empuja un diente de abajo y a la vez se desliza sobre él. Los dos solo se tocan en un punto pequeño, así que esta transmisión sirve para cargas ligeras. La regla es sencilla. La inclinación de los dientes de arriba más la inclinación de los de abajo es igual al ángulo entre los ejes.",
    "Con los ejes a medio ángulo recto, los dientes de abajo son rectos, así que la inclinación de arriba lo hace todo. Prueba Un ángulo recto. Ahora el engranaje de abajo también tiene dientes inclinados, y las dos inclinaciones suman un ángulo recto."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown, que muestra un engranaje de dientes inclinados sobre un engranaje de dientes rectos en un eje en ángulo. Los postes, la base, los tamaños, los ángulos y el número de dientes son inventados. La pareja en ángulo recto se añadió para mostrar cómo se suman las inclinaciones.",
  values: {},
  text: "Diferentes clases de engranajes para transmitir el movimiento giratorio de un eje a otro dispuesto oblicuamente respecto a él."
});
