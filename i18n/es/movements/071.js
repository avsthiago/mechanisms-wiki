M507.tr(71, {
  title: "Empujador y clavijas con aro de bloqueo interior",
  lede: "Una rueda que gira todo el tiempo hace avanzar una segunda rueda un pasito en cada vuelta. Entre un paso y otro, dos clavijas descansan contra el interior de un aro de la rueda motriz, así que la segunda rueda no puede moverse sola. Los contadores usan pasos así.",
  alt: "Dos discos en una placa vertical. El disco de la derecha está delante del de la izquierda y lo cubre en parte. El disco de la derecha es transparente y deja ver un anillo elevado con dos huecos y un brazo corto en su cara de atrás. El disco de la izquierda tiene un anillo de clavijas cortas, y tres de ellas están dentro del anillo.",
  parts: {
    drive: { name: "Rueda motriz", note: "Gira todo el tiempo. Se muestra transparente para que puedas ver el aro y el brazo de su cara de atrás." },
    studs: { name: "Rueda de clavijas", note: "Un disco con clavijas cortas que sobresalen de su cara. Avanza una clavija cada vez. Fíjate en la clavija roja." },
    tappet: { name: "Brazo empujador", note: "Está fijo a la parte de atrás de la rueda motriz. Una vez por vuelta golpea la clavija del medio y la empuja hacia abajo. Un brazo así se llama empujador." },
    rim: { name: "Aro", note: "Un anillo elevado en la parte de atrás de la rueda motriz. Dos clavijas descansan contra su interior, así que la rueda de clavijas queda bloqueada. Dos huecos del aro dejan entrar y salir clavijas." }
  },
  controls: { n: { label: "Clavijas en la rueda" } },
  readouts: { t: "Motor", s: "Rueda de clavijas" },
  how: [
    "La rueda motriz gira todo el tiempo. Tres clavijas están dentro de su aro. Una vez por vuelta, el brazo de su parte de atrás golpea la del medio y la empuja hacia abajo. La clavija se desliza hacia fuera por el brazo y se cae de su punta redonda. Para entonces la rueda de clavijas ha avanzado exactamente una clavija.",
    "El resto del tiempo las clavijas de arriba y de abajo descansan contra el interior del aro. La rueda de clavijas no puede girar en ningún sentido, porque una de ellas tendría que empujar hacia fuera a través del aro. Los dos huecos del aro quedan a cada lado del brazo. Mientras el brazo empuja, la clavija de abajo sale por un hueco y una clavija nueva entra por el otro.",
    "Así, la rueda de clavijas necesita tantas vueltas del motor como clavijas tiene para dar una vuelta completa. Prueba 8 clavijas, luego 12, y fíjate en cómo el aro se hace más grande o más pequeño para ajustarse."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown no da medidas, así que los tamaños de las ruedas, del aro, de los huecos y del brazo, y la placa vertical que los sostiene son inventados. Aquí la rueda motriz es transparente, porque Brown dibuja el aro con líneas de puntos. El brazo tiene la punta redonda para soltar cada clavija con suavidad. Durante un instante, mientras un hueco pasa junto a una clavija en reposo, el aro solo sujeta la rueda en un sentido. La opción de 8 o 12 clavijas se añadió para mostrar qué cambia.",
  values: { " turn": " vuelta", " turns": " vueltas", " stud": " clavija", " studs": " clavijas" },
  text: "La circunferencia interior (mostrada con líneas de puntos) del aro de la rueda motriz, B, sirve de seguro contra el que descansan dos de las clavijas de la rueda C, hasta que el empujador, A, al golpear una de las clavijas, hace que la siguiente de abajo salga del aro de guarda por la muesca inferior, y otra clavija entra en el aro por la muesca superior."
});
