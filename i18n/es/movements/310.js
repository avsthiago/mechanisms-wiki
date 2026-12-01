M507.tr(310, {
  title: "Escape de gravedad de tres patas",
  lede: "Un peso intenta hacer girar una rueda con tres patas finas. Dos marcos colgantes, llamados paletas, se turnan para detener una pata. La rueda levanta un poco cada paleta, y la paleta empuja luego el péndulo con su propio peso al volver a caer. La rueda nunca toca el péndulo, así que todos los empujones son iguales.",
  alt: "Dos marcos largos cuelgan uno junto al otro de pasadores cerca de la parte de arriba, se separan más abajo y luego se curvan de nuevo para encontrarse a ambos lados de la varilla de un péndulo. Entre ellos, a unos dos tercios del camino hacia abajo, hay una rueda pequeña con tres patas finas y tres clavijas alrededor de su centro. Cada marco tiene un bloque pequeño oscuro donde descansa una pata, y un brazo corto que llega hasta las clavijas. Una aspa larga y plana, el volante de aire, gira detrás de la rueda.",
  parts: {
    wheel: { name: "Rueda de escape", note: "Tres patas finas en un eje. Un peso, que no se ve, intenta hacerla girar en el sentido de las agujas del reloj. Las dos paletas se turnan para detener una pata. Fíjate en la pata roja." },
    pins: { name: "Clavijas elevadoras", note: "Tres clavijas cerca del centro de la rueda. Al girar la rueda, una clavija empuja una paleta un poco hacia fuera y luego la sujeta ahí." },
    pallets: { name: "Paletas", note: "Dos marcos que cuelgan de pasadores cerca de la parte de arriba. Cada uno tiene un tope oscuro para las patas, un brazo para las clavijas elevadoras y una clavija abajo que empuja el péndulo." },
    pend: { name: "Péndulo", note: "Oscila entre las clavijas de abajo de las dos paletas. Aparta cada paleta de su pata, y el peso de la paleta lo empuja de vuelta." },
    fly: { name: "Aspa de freno", note: "Una aspa plana en el eje de la rueda. Tiene que batir el aire al girar, así que la rueda no puede saltar demasiado rápido y chocar contra los topes." }
  },
  controls: { drive: { label: "Fuerza del peso sobre la rueda", presets: { "1": "Media", "2": "Fuerte", "0.5": "Débil" } } },
  readouts: { beat: "Pulsos", swing: "Oscilación", jump: "Tiempo del paso" },
  how: [
    "Empieza con la paleta cuyo tope tiene una pata apoyada. La rueda no puede girar. Una clavija verde cerca del centro mantiene esta paleta empujada un poco hacia fuera.",
    "El péndulo oscila hacia fuera y encuentra la clavija de abajo de esa paleta. Lleva la paleta más afuera, y el tope se desliza fuera de la pata. La rueda da un salto. Al girar, otra clavija verde empuja la otra paleta hacia fuera, y la siguiente pata cae sobre el tope de esa paleta. Luego el péndulo oscila de vuelta y la primera paleta cae con él. Su clavija elevadora ya se ha apartado, así que cae más de lo que se había levantado. Esa caída extra es el empujón que mantiene el péndulo oscilando.",
    "El empujón viene del peso de la paleta, no de la rueda. Prueba Débil, luego Fuerte. La rueda salta más rápido, pero el péndulo oscila igual de lejos que antes. Un reloj así mide bien el tiempo aunque cambie la fuerza que tira de su rueda."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Las clavijas elevadoras son más grandes y están más lejos del centro de lo que muestra Brown, para que se vea cómo trabajan. La rueda está sobre la línea del medio, donde Brown la dibuja un poco hacia un lado. El péndulo cuelga por delante, donde Brown lo muestra por detrás. El aspa es más corta que en el dibujo y está fija a la rueda. Los espolones en los extremos de las patas, la placa de atrás, las clavijas de reposo, la lenteja, la base y todas las medidas son inventados. El peso que hace girar la rueda no está. En este modelo nada roza. Solo el aire frena el péndulo y el aspa.",
  values: { " a min": " por min" },
  text: "Escape de gravedad de tres patas. El levantamiento de las paletas, A y B, lo hacen las tres clavijas cerca del centro de la rueda de escape, y las paletas vibran desde dos centros cerca del punto de suspensión del péndulo. La rueda de escape queda bloqueada por medio de topes, D y E, en las paletas."
});
