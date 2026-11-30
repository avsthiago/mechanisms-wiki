M507.tr(312, {
  title: "Escape de gravedad de Bloxam",
  lede: "Un peso intenta hacer girar una rueda grande y otra pequeña en un mismo eje. Dos brazos colgantes, llamados paletas, se turnan para detener un diente de la rueda grande. La rueda pequeña levanta un poco cada paleta, y la paleta empuja luego el péndulo con su propio peso al volver a caer. Las ruedas nunca tocan el péndulo, así que todos los empujones son iguales.",
  alt: "Una rueda grande con nueve radios finos, un borde de barras rectas y un diente pequeño puntiagudo en cada esquina. Una rueda de estrella pequeña está en su centro. Dos brazos largos cuelgan de pasadores muy por encima de la rueda y se abren a cada lado de ella. Cada uno termina en un bloque pequeño oscuro junto al borde y envía una rama hacia la rueda pequeña: la de la derecha en línea recta, la de la izquierda curvándose por debajo. Una varilla de péndulo cuelga por el medio entre dos clavijas de las ramas.",
  parts: {
    wheel: { name: "Rueda grande", note: "Un peso, que no se ve, intenta hacerla girar en el sentido de las agujas del reloj. Los topes de las dos paletas se turnan para atrapar uno de sus nueve dientes. Fíjate en el diente rojo." },
    lift: { name: "Rueda pequeña", note: "Una rueda de estrella pequeña fija en el mismo eje. Al girar, una de sus puntas se desliza por la nariz inclinada de una paleta y empuja la paleta hacia fuera." },
    pallets: { name: "Paletas", note: "Dos brazos que cuelgan de pasadores arriba. Cada uno tiene un tope oscuro para la rueda grande, una nariz inclinada para la rueda pequeña y una clavija de horquilla que empuja el péndulo." },
    pend: { name: "Péndulo", note: "Oscila entre las clavijas de horquilla de las dos paletas. Aparta cada paleta de su diente, y el peso de la paleta lo empuja de vuelta." }
  },
  controls: { drive: { label: "Fuerza del peso sobre las ruedas", presets: { "1": "Media", "2": "Fuerte", "0.5": "Débil" } } },
  readouts: { beat: "Pulsos", swing: "Oscilación", jump: "Tiempo del paso" },
  how: [
    "Empieza con la paleta cuyo tope tiene apoyado un diente de la rueda grande. Las ruedas no pueden girar. Una punta de la rueda pequeña está bajo la nariz de esta paleta y la mantiene empujada un poco hacia fuera.",
    "El péndulo oscila hacia fuera y encuentra la clavija de horquilla de esa paleta. Lleva la paleta más afuera, y el tope se desliza fuera del diente. Las ruedas dan un salto. Al girar, una punta de la rueda pequeña se desliza por la nariz de la otra paleta y la empuja hacia fuera, y el siguiente diente cae sobre el tope de esa paleta. Luego el péndulo oscila de vuelta y la primera paleta cae con él. La punta que la sostenía ya se ha apartado, así que cae más de lo que se había levantado. Esa caída extra es el empujón que mantiene el péndulo oscilando.",
    "El empujón viene del peso de la paleta, no de las ruedas. Prueba Débil, luego Fuerte. Las ruedas saltan más rápido, pero el péndulo oscila igual de lejos que antes. Un reloj así mide bien el tiempo aunque cambie la fuerza que tira de sus ruedas."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La rueda pequeña es más grande de lo que muestra Brown, para que se vea cómo levanta las paletas. Las dos paletas cuelgan de dos pasadores colocados uno junto al otro, donde Brown dibuja uno. La forma de las narices y los topes, el lugar de las clavijas de horquilla, el péndulo, la placa de atrás, las clavijas de reposo, la base y todas las medidas son inventados. El peso que hace girar las ruedas no está. En este modelo nada roza. Solo el aire frena el péndulo y las ruedas.",
  values: { " a min": " por min" },
  text: "Escape de gravedad de Bloxam. Las paletas las levanta alternadamente la rueda pequeña, y la parada la hace la acción de los topes, A y B, sobre la rueda más grande. E y F son las clavijas de horquilla que abrazan el péndulo."
});
