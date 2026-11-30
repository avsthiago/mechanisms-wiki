M507.tr(38, {
  title: "Rotación en parte constante y en parte variable",
  lede: "Dos engranajes iguales se mueven uno al otro a la misma velocidad durante casi toda la vuelta. Luego sus dientes se detienen y dos pares de brazos dentados toman el relevo. Un par hace que el segundo engranaje corra y el otro hace que se retrase, mientras el primero sigue girando a ritmo constante.",
  alt: "Dos engranajes iguales, uno junto al otro, sobre una placa vertical, cada uno con un gran trozo cortado. En cada corte hay un brazo dentado corto cerca del centro y un brazo dentado largo que llega hasta la otra rueda. El engranaje de la izquierda mueve al otro, y una franja roja marca el de la derecha.",
  parts: {
    drive: { name: "Engranaje motriz", note: "Un engranaje con un trozo cortado, que gira a velocidad constante. Mientras sus dientes encuentran los de la otra rueda, los dos giran a la misma velocidad." },
    driven: { name: "Engranaje conducido", note: "El mismo engranaje, girado media vuelta. Fíjate en la franja roja. Gira con constancia, luego corre y luego se retrasa." },
    fast: { name: "Par rápido", note: "Un brazo dentado largo de la rueda motriz empuja uno corto de la rueda conducida. Un pequeño giro del brazo largo hace girar mucho al corto." },
    slow: { name: "Par lento", note: "Un brazo dentado corto de la rueda motriz empuja uno largo de la rueda conducida. El brazo corto tiene que girar mucho para mover un poco al largo." }
  },
  controls: { arms: { label: "Brazos dentados", options: { drawn: "Como en el dibujo", close: "Más parecidos en tamaño" } } },
  readouts: { in: "Motriz", out: "Conducido", mesh: "Engranados" },
  how: [
    "El engranaje de la izquierda gira a ritmo constante. Durante casi toda la vuelta sus dientes empujan los dientes del engranaje de la derecha. Los engranajes tienen el mismo tamaño, así que el de la derecha gira a la misma velocidad, en sentido contrario. Un signo menos en el indicador significa el otro sentido.",
    "Cada engranaje tiene un trozo cortado, así que durante un rato los dientes grandes no se encuentran. Unos brazos dentados llenan el corte. Primero un brazo largo de la izquierda empuja uno corto de la derecha. La punta de un brazo largo recorre mucho camino, así que el brazo corto sale lanzado y el engranaje de la derecha corre. Más tarde un brazo corto de la izquierda empuja uno largo de la derecha, y el engranaje de la derecha se retrasa.",
    "La carrera y el retraso se compensan, así que los dos engranajes siguen terminando cada vuelta a la vez. Prueba Como en el dibujo, luego Más parecidos en tamaño, y fíjate en cuánto cambia la velocidad Conducido."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown solo muestra las dos ruedas cortadas y los brazos dentados entre sus centros. La placa, los tamaños y el número de dientes son inventados. Se ha dejado fuera un diente o dos al final de algunas filas, para que los dientes no choquen cuando cambia la velocidad. En una máquina de verdad estos cambios de velocidad llegarían como golpes secos. La elección del tamaño de los brazos se añadió para mostrar qué cambia.",
  values: { "Fast pair": "Par rápido", "Gear teeth": "Dientes de los engranajes", "Slow pair": "Par lento" },
  text: "Un medio de convertir el movimiento giratorio, con el cual la velocidad se hace uniforme durante una parte de la revolución y variable durante otra."
});
