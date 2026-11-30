M507.tr(123, {
  title: "Cremallera doble y medias ruedas dentadas",
  lede: "Un marco con una barra dentada a cada lado sube y baja deslizándose. Dos medias ruedas se turnan para ser empujadas por las barras, y hacen girar un engranaje central. El engranaje central siempre gira hacia el mismo lado, así que el empujar y tirar en línea recta se convierte en un giro constante.",
  alt: "Un marco alto con una barra dentada a cada lado está en el medio. A la izquierda y a la derecha hay una media rueda con dientes en su borde curvo. Detrás de cada media rueda hay un engranaje pequeño, y los dos engranajes pequeños tocan un engranaje central más grande que se ve por el hueco entre las barras.",
  parts: {
    frame: { name: "Cremallera doble", note: "Un marco con una barra dentada a cada lado, llamada cremallera. Se desliza hacia arriba y hacia abajo. Fíjate en el bloque rojo que lleva." },
    sector: { name: "Sectores dentados", note: "Dos trozos de rueda con dientes en su borde curvo, llamados sectores. Cada uno lleva un engranaje pequeño fijo detrás. Los dos giran siempre hacia el mismo lado." },
    centre: { name: "Engranaje central", note: "La salida. Está detrás del marco y lo hacen girar los dos engranajes pequeños. La franja roja muestra que siempre gira hacia el mismo lado." }
  },
  speed: { label: "Subir y bajar", unit: " por min" },
  readouts: { y: "Marco", who: "Empuja", out: "Engranaje central" },
  viewLabels: { "3d": "3D", front: "Frente", side: "Lado" },
  how: [
    "El marco se desliza hacia arriba y hacia abajo. Sus dos barras dentadas quedan frente a dos medias ruedas, una a cada lado. Una media rueda tiene dientes solo en una parte de su borde curvo, así que agarra una barra durante una parte de cada vuelta y luego la suelta.",
    "Cuando el marco sube, la media rueda izquierda es empujada y gira. Sus dientes se acaban y el marco se detiene un momento. Entonces el primer diente de la media rueda derecha encuentra la otra barra, y el marco empieza a bajar. Ahora la media rueda derecha es empujada y gira hacia el mismo lado. Un engranaje pequeño fijo detrás de cada media rueda hace girar el engranaje central, así que el engranaje central nunca se detiene y nunca gira hacia atrás.",
    "Baja la velocidad al mínimo. Sigue el bloque rojo mientras el marco sube y baja, y fíjate en la franja roja del engranaje central. El marco cambia de dirección cada vez, pero la franja nunca."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Se quitaron los dos topes de la cremallera y la pieza curva del engranaje central. Aquí el engranaje central mantiene las dos medias ruedas a compás, y los dientes están alineados por cálculo, así que cada media rueda encuentra su barra después de que la otra la haya soltado. El soporte, los bloques guía, las barras de los extremos, los tamaños y los números de dientes son inventados. El marco se detiene y da la vuelta en un instante en cada extremo, algo que uno real solo lograría con un volante pesado que lo llevara a través. A los extremos de cada media rueda se les quitaron dientes para que nunca choquen con las barras.",
  values: { "Left": "Izquierda", "Right": "Derecha" },
  text: "Pensado como sustituto de la manivela. El movimiento rectilíneo alternativo de la cremallera doble da un movimiento giratorio continuo al engranaje central. Los dientes de la cremallera actúan sobre los de los dos sectores dentados semicirculares, y los engranajes rectos unidos a los sectores actúan sobre el engranaje central. Los dos topes de la cremallera, mostrados con líneas de puntos, son atrapados por la pieza curva del engranaje central y llevan los sectores dentados, alternativamente, a engranar con la cremallera doble."
});
