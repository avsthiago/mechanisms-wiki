M507.tr(72, {
  title: "Martillo de báscula",
  lede: "Una rueda que gira, con levas, levanta un martillo pesado y lo deja caer una y otra vez. Cada leva da un golpe. Las fraguas antiguas lo usaban, con una rueda hidráulica que hacía el trabajo, para golpear hierro caliente y darle forma.",
  alt: "Un brazo largo de martillo oscila sobre un pasador en su extremo derecho. Su cabeza pesada descansa sobre una barra de hierro puesta en un alto bloque de yunque, a la izquierda. Bajo el centro del brazo gira una rueda con cuatro levas curvas, que levanta el brazo por un pequeño saliente y luego lo deja caer.",
  parts: {
    wiper: { name: "Rueda de levas", note: "Una rueda con cuatro levas curvas, llamadas levas de levantamiento. Cada una levanta el martillo una vez por vuelta. Fíjate en la leva roja para contar las vueltas." },
    hammer: { name: "Martillo", note: "Una cabeza pesada en un brazo largo, llamado mango. El brazo oscila sobre un pasador en su extremo derecho." },
    lug: { name: "Saliente", note: "Un pequeño tope bajo el brazo. Las levas lo empujan para levantar el martillo." },
    work: { name: "Barra de hierro", note: "El hierro caliente al que se da forma. Está sobre el yunque, un bloque pesado que recibe cada golpe." }
  },
  controls: { cams: { label: "Levas en la rueda", options: { "2": "Dos", "4": "Cuatro", "6": "Seis" } } },
  readouts: { turns: "Rueda", blows: "Golpes" },
  how: [
    "La rueda gira en el sentido de las agujas del reloj. Una leva se desliza bajo el saliente y lo empuja hacia arriba. El brazo oscila sobre su pasador, así que la cabeza del otro extremo sube aún más que el saliente.",
    "Cuando la punta de la leva pasa el saliente, nada sostiene ya el martillo. Cae por su propio peso y golpea el hierro. Con cuatro levas, la rueda da cuatro golpes en cada vuelta.",
    "Prueba con dos, cuatro y seis levas, y compara los golpes con las vueltas de la rueda. Luego prueba seis levas a máxima velocidad. Fíjate en si el martillo tiene tiempo de caer del todo."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La forma exacta de las levas, el poste que sostiene el eje de la rueda, el pasador y las mejillas sobre las que oscila el brazo, y la barra de hierro son inventados. El martillo cae libremente por su propio peso, como uno de verdad. La opción de dos o seis levas se añadió para comparar.",
  values: { " turn": " vuelta", " turns": " vueltas" },
  text: "Es un movimiento de martillo de báscula: la revolución de la leva o rueda de levas, B, levanta el martillo, A, cuatro veces en cada revolución."
});
