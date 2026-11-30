M507.tr(309, {
  title: "Escape de gravedad de Mudge",
  lede: "Un peso intenta hacer girar la rueda dentada. Dos brazos con peso, llamados paletas, se turnan para detenerla. La rueda levanta un poco cada brazo, y el brazo empuja luego el péndulo con su propio peso al volver a caer. La rueda nunca toca el péndulo, así que todos los empujones son iguales.",
  alt: "Una rueda con treinta dientes puntiagudos. Encima de ella, dos brazos bajan inclinados hacia la izquierda y la derecha desde dos pasadores colocados uno junto al otro, como un tejado sobre la rueda. Cada brazo lleva una bola pesada en un tallo corto y tiene debajo un bloque pequeño con una muesca que descansa sobre los dientes. De cada pasador cuelga una cola larga y fina que cruza la rueda hasta un pasador cerca de la parte de abajo. Un péndulo cuelga por el medio, con una barra corta que lo cruza entre los dos pasadores de las colas.",
  parts: {
    wheel: { name: "Rueda de escape", note: "Un peso, que no se ve, intenta hacerla girar en el sentido de las agujas del reloj. Sus dientes levantan las paletas y luego estas los detienen. Fíjate en el diente rojo." },
    pallets: { name: "Paletas", note: "Dos brazos, cada uno girando en su propio pasador. Bajo cada brazo hay una pendiente que termina en un gancho. De cada uno cuelga una cola larga hasta un pasador junto al péndulo." },
    weights: { name: "Pesos", note: "Una bola en cada brazo de paleta. Su peso tira del brazo hacia abajo, hacia la rueda, y eso es lo que empuja el péndulo." },
    pend: { name: "Péndulo", note: "Oscila entre los dos pasadores de las colas. Levanta cada paleta de su diente, y el peso de la paleta lo empuja de vuelta." }
  },
  controls: { drive: { label: "Fuerza del peso sobre la rueda", presets: { "1": "Media", "2": "Fuerte", "0.5": "Débil" } } },
  readouts: { beat: "Pulsos", swing: "Oscilación", jump: "Tiempo del paso" },
  how: [
    "Cada paleta es un brazo con una bola pesada, que gira en su propio pasador de arriba. Bajo el brazo hay una cara inclinada que termina en un pequeño gancho. Un diente de la rueda se desliza por la pendiente y levanta el brazo. Luego el diente choca con el gancho, y la rueda se detiene.",
    "De cada paleta cuelga una cola larga hasta un pasador junto al péndulo. El péndulo oscila hacia fuera, encuentra el pasador y levanta el brazo un poco más. El gancho se aparta del diente. La rueda da un salto y levanta el otro brazo. Luego el péndulo oscila de vuelta y el primer brazo cae con él. Ya ningún diente lo sostiene, así que cae más de lo que se había levantado. Esa caída extra es el empujón que mantiene el péndulo oscilando.",
    "El empujón viene del peso de la paleta, no de la rueda. Prueba Débil, luego Fuerte. La rueda salta más rápido, pero el péndulo oscila igual de lejos que antes. Un reloj así mide bien el tiempo aunque cambie la fuerza que tira de su rueda."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown no dibuja el péndulo, así que la varilla, la barra que la cruza y toca los dos pasadores de las colas, y la lenteja son inventadas. Las colas cuelgan más juntas que en el dibujo. La forma exacta de las pendientes y los ganchos, la placa de atrás, las clavijas de reposo, la base y todas las medidas son inventadas. El peso que hace girar la rueda no está. En este modelo nada roza. Solo el aire frena el péndulo y la rueda.",
  values: { " a min": " por min" },
  text: "Escape de gravedad de Mudge. Las paletas, A, B, en vez de estar en un solo eje, están en dos, como se muestra en C. El péndulo juega entre las clavijas de la horquilla, P, Q, y así levanta una de las paletas con peso fuera de la rueda en cada vibración. Cuando el péndulo vuelve, la paleta cae con él, y el peso de la paleta da el impulso."
});
