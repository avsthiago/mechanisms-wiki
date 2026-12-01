M507.tr(311, {
  title: "Escape de gravedad doble de tres patas",
  lede: "Un peso intenta hacer girar dos ruedas de tres patas en un mismo eje. Dos marcos colgantes, llamados paletas, se turnan para detener una pata. Las ruedas levantan un poco cada paleta, y la paleta empuja luego el péndulo con su propio peso al volver a caer. Las ruedas nunca tocan el péndulo, así que todos los empujones son iguales.",
  alt: "Dos marcos largos cuelgan uno junto al otro de pasadores arriba y se abomban hacia fuera como un rombo alto, encontrándose de nuevo abajo a ambos lados de la varilla de un péndulo. En el medio del rombo hay dos ruedas con tres patas finas cada una, una delante de los marcos y otra detrás, y tres clavijas pequeñas alrededor de su centro. Cada marco tiene un bloque pequeño oscuro en su punto más ancho, donde descansa una pata, y un brazo que llega hasta las clavijas.",
  parts: {
    front: { name: "Rueda de delante", note: "Tres patas finas en el eje de la rueda. Un peso, que no se ve, intenta hacerla girar en el sentido de las agujas del reloj. Sus patas las detiene la paleta de la derecha. Fíjate en la pata roja." },
    back: { name: "Rueda de atrás", note: "Otras tres patas en el mismo eje, colocadas justo a mitad de camino entre las de delante. Sus patas las detiene la paleta de la izquierda. También lleva las clavijas elevadoras." },
    pins: { name: "Clavijas elevadoras", note: "Tres clavijas entre las dos ruedas. Al girar las ruedas, una clavija empuja una paleta un poco hacia fuera y luego la sujeta ahí." },
    pallets: { name: "Paletas", note: "Dos marcos que cuelgan de pasadores arriba, entre las dos ruedas. Cada uno tiene un tope oscuro para las patas, un brazo para las clavijas elevadoras y una clavija abajo que empuja el péndulo." },
    pend: { name: "Péndulo", note: "Oscila entre las clavijas de abajo de las dos paletas. Aparta cada paleta de su pata, y el peso de la paleta lo empuja de vuelta." },
    fly: { name: "Aspa de freno", note: "Una aspa plana en el eje de las ruedas. Tiene que batir el aire al girar, así que las ruedas no pueden saltar demasiado rápido y chocar contra los topes." }
  },
  controls: { drive: { label: "Fuerza del peso sobre las ruedas", presets: { "1": "Media", "2": "Fuerte", "0.5": "Débil" } } },
  readouts: { beat: "Pulsos", swing: "Oscilación", jump: "Tiempo del paso" },
  how: [
    "Empieza con la paleta cuyo tope tiene una pata apoyada. Las ruedas no pueden girar. Una clavija verde cerca del centro mantiene esta paleta empujada un poco hacia fuera.",
    "El péndulo oscila hacia fuera y encuentra la clavija de abajo de esa paleta. Lleva la paleta más afuera, y el tope se desliza fuera de la pata. Las ruedas dan un salto. Al girar, otra clavija verde empuja la otra paleta hacia fuera, y una pata de la otra rueda cae sobre su tope. Luego el péndulo oscila de vuelta y la primera paleta cae con él. Su clavija elevadora ya se ha apartado, así que cae más de lo que se había levantado. Esa caída extra es el empujón que mantiene el péndulo oscilando.",
    "El empujón viene del peso de la paleta, no de las ruedas. Prueba Débil, luego Fuerte. Las ruedas saltan más rápido, pero el péndulo oscila igual de lejos que antes. Un reloj así mide bien el tiempo aunque cambie la fuerza que tira de sus ruedas."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Las clavijas elevadoras son más grandes y están más lejos del centro de lo que muestra Brown, para que se vea cómo trabajan. El péndulo cuelga por delante, donde Brown lo muestra por detrás. El aspa es más corta que en el dibujo y está fija a las ruedas. Los espolones en los extremos de las patas, la forma de los brazos, la placa de atrás, las clavijas de reposo, la lenteja, la base y todas las medidas son inventados. El peso que hace girar las ruedas no está. En este modelo nada roza. Solo el aire frena el péndulo y el aspa.",
  values: { " a min": " por min" },
  text: "Escape de gravedad doble de tres patas. Aquí se usan dos ruedas de bloqueo, A, B, C, y a, b, c, con un solo juego de clavijas elevadoras entre ellas. Las dos ruedas están lo bastante separadas para dejar que las paletas queden entre ellas. Los dientes de la rueda de bloqueo mencionada primero los detiene un diente de parada, D, en una paleta, y los de la otra, un diente de parada, E, en la otra paleta."
});
