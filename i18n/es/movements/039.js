M507.tr(39, {
  title: "Sol y planeta",
  lede: "Una barra que un motor empuja arriba y abajo hace girar un eje sin necesidad de manivela. Un engranaje en el extremo de la barra rueda alrededor de un engranaje del eje. El eje da dos vueltas por cada vuelta que da el engranaje de la barra a su alrededor.",
  alt: "Dos engranajes iguales engranados. El de la izquierda, el engranaje sol, está fijo a un eje con un volante de radios detrás. El de la derecha, el engranaje planeta, está fijo al extremo inferior de una barra larga y vertical. Un brazo une los centros de los dos engranajes. El extremo superior de la barra se desliza en una guía vertical.",
  parts: {
    planet: { name: "Barra y engranaje planeta", note: "El engranaje está fijo al extremo inferior de la barra, así que nunca gira sobre sí mismo. Solo se inclina un poco cuando la barra se ladea. El extremo superior de la barra se desliza arriba y abajo por una guía." },
    sun: { name: "Engranaje sol", note: "Fijo al eje del volante. El engranaje planeta rueda a su alrededor y lo mueve. Fíjate en la franja roja para contar sus vueltas." },
    arm: { name: "Brazo", note: "Une los centros de los dos engranajes. Gira libre sobre el eje y mantiene engranado el engranaje planeta mientras da la vuelta." },
    fly: { name: "Volante de inercia", note: "Una rueda pesada en el mismo eje que el engranaje sol. Mantiene el eje girando con suavidad entre los empujones de la barra." }
  },
  controls: { size: { label: "Engranaje planeta", options: { same: "Igual que el sol", small: "La mitad de grande" } } },
  readouts: { arm: "Brazo", sun: "Engranaje sol" },
  how: [
    "La barra sube y baja, y su engranaje es llevado alrededor del engranaje sol. El brazo mantiene unidos los dos centros. La barra se inclina un poco, pero su engranaje nunca da una vuelta entera sobre sí mismo.",
    "Imagina que el engranaje planeta está quieto mientras lo llevan en círculo. Sus dientes ruedan por los dientes del sol como una rueda por un camino curvo. Una vuelta completa lleva al engranaje sol una vuelta. El rodar de los dientes añade una vuelta más. Así, el engranaje sol da dos vueltas por cada vuelta del brazo.",
    "Mira los indicadores. Con engranajes iguales, el sol da dos vueltas por cada vuelta del brazo. Prueba La mitad de grande y compara. La vuelta extra que viene del rodar ahora es solo de media vuelta."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown muestra los dos engranajes, el brazo y el extremo inferior de la barra. El anillo con ranuras que rodea al engranaje sol se dibuja aquí como un volante detrás de los engranajes. La guía del extremo superior de la barra, la placa y la base, los tamaños y el número de dientes son inventados. En una máquina de verdad la barra cuelga del extremo de un balancín en vez de una guía recta. La elección del tamaño del planeta se añadió para mostrar de dónde viene la segunda vuelta.",
  values: { " turns": " vueltas" },
  keep: ["Watt"],
  text: "Movimiento de sol y planeta. El engranaje recto de la derecha, llamado engranaje planeta, está unido al centro del otro, o engranaje sol, por un brazo que conserva una distancia constante entre sus centros. James Watt lo usó como sustituto de la manivela en una máquina de vapor, después de que otra parte patentara el uso de la manivela. Cada revolución del engranaje planeta, que está unido rígidamente a la biela, da dos al engranaje sol, que está enchavetado al eje del volante de inercia."
});
