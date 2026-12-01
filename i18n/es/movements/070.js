M507.tr(70, {
  title: "Empujador y clavijas con aro de bloqueo",
  lede: "Una rueda que gira todo el tiempo hace avanzar una segunda rueda un pasito en cada vuelta. Entre un paso y otro, un aro de la rueda motriz bloquea la segunda rueda, para que no se mueva sola. Los contadores usan pasos así.",
  alt: "Dos discos en una placa vertical. El disco de la derecha está delante del de la izquierda y lo cubre en parte. El disco de la derecha es transparente y deja ver un aro elevado y un brazo corto en su cara de atrás. El disco de la izquierda tiene un anillo de clavijas cortas, y una clavija está apoyada en el exterior del aro.",
  parts: {
    drive: { name: "Rueda motriz", note: "Gira todo el tiempo. Se muestra transparente para que puedas ver el aro y el brazo de su cara de atrás." },
    studs: { name: "Rueda de clavijas", note: "Un disco con clavijas cortas que sobresalen de su cara. Avanza una clavija cada vez. Fíjate en la clavija roja." },
    tappet: { name: "Brazo empujador", note: "Está fijo a la parte de atrás de la rueda motriz. Una vez por vuelta engancha una clavija y la empuja. Un brazo así se llama empujador." },
    rim: { name: "Aro", note: "Un anillo elevado en la parte de atrás de la rueda motriz. Una clavija apoyada en su exterior no puede moverse, así que la rueda de clavijas queda bloqueada. Un hueco del aro deja pasar una clavija." }
  },
  controls: { n: { label: "Clavijas en la rueda" } },
  readouts: { t: "Motor", s: "Rueda de clavijas" },
  how: [
    "La rueda motriz gira todo el tiempo. Una vez por vuelta, el brazo de su parte de atrás barre la rueda de clavijas. Engancha una clavija y la empuja hacia abajo. Eso hace avanzar la rueda de clavijas exactamente una clavija.",
    "El resto del tiempo una clavija descansa contra el exterior del aro. La rueda de clavijas no puede girar, porque esa clavija tendría que entrar en el aro. El hueco del aro queda justo delante del brazo. Así, la rueda de clavijas solo está libre mientras el brazo empuja. La clavija entra por el hueco y sale otra vez por el mismo hueco.",
    "Así, la rueda de clavijas necesita tantas vueltas del motor como clavijas tiene para dar una vuelta completa. Prueba 8 clavijas, luego 12, y fíjate en cómo el aro se hace más grande o más pequeño para ajustarse."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown no da medidas, así que los tamaños de las ruedas, del aro, del hueco y del brazo, y la placa vertical que los sostiene son inventados. Aquí la rueda motriz es transparente, porque Brown dibuja el aro con líneas de puntos. La opción de 8 o 12 clavijas se añadió para mostrar qué cambia.",
  values: { " turn": " vuelta", " turns": " vueltas", " stud": " clavija", " studs": " clavijas" },
  text: "La rueda motriz, C, tiene un aro, mostrado con contorno de puntos, cuyo exterior sirve de apoyo y tope para las clavijas de la otra rueda, A, cuando el empujador, B, no está en contacto con las clavijas. Una abertura en este aro sirve para dejar que una clavija pase hacia dentro y otra hacia fuera. El empujador está frente al centro de esta abertura."
});
