M507.tr(359, {
  title: "Taladro de bomba",
  lede: "Un disco pesado gira sobre un palo, y el palo lleva una broca. Presiona una barra hacia abajo y los cordones se desenrollan, lo que hace girar el palo. El disco sigue girando y enrolla de nuevo los cordones en el otro sentido, y eso levanta la barra.",
  alt: "Un eje vertical con una broca en su extremo inferior y un disco redondo y pesado cerca de la parte de abajo. Una barra transversal se desliza por el eje. Dos cordones van desde los extremos de la barra hasta lo alto del eje y se enrollan alrededor de él.",
  parts: {
    bar: { name: "Barra transversal", note: "Una barra con un agujero, suelta en el eje. La presionas hacia abajo con la mano. Los cordones están atados a sus dos extremos." },
    cords: { name: "Cordones", note: "Dos cordones de los extremos de la barra a lo alto del eje. Se enrollan alrededor del eje, primero en un sentido y luego en el otro." },
    spindle: { name: "Eje y broca", note: "El palo que gira. La broca está fija en su extremo inferior." },
    disc: { name: "Disco pesado", note: "Fijo al eje. Una vez que gira cuesta pararlo, así que mantiene el eje girando. Fíjate en su franja roja." }
  },
  controls: { m: { label: "Peso del disco", options: { 150: "Ligero", 400: "Medio", 900: "Pesado" } } },
  speed: { label: "Fuerza sobre la barra", unit: "" },
  readouts: { w: "Eje", y: "Barra", t: "Cordón enrollado" },
  how: [
    "Mira los cordones. Están enrollados alrededor de lo alto del eje y atados a los extremos de la barra. Cuando la barra baja, los cordones se tensan y se desenrollan. Al tirar de un cordón para sacarlo, el eje gira.",
    "La barra llega abajo, pero el disco pesado sigue girando. Enrolla de nuevo los cordones, esta vez en el otro sentido. Eso levanta la barra otra vez. Luego presionas hacia abajo de nuevo, y el eje gira en un sentido y luego en el otro, sin parar.",
    "Prueba el disco ligero, luego el pesado. Un disco pesado sigue girando más tiempo y da un giro más parejo. Sube o baja la fuerza y mira lo rápido que va el eje."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La mano no está dibujada: el modelo presiona la barra por ti mientras baja. Las longitudes, el peso del disco y la cantidad de rozamiento son inventados. Un tope deja subir la barra solo hasta cierto punto.",
  values: { " turns": " vueltas" },
  text: "Aparato primitivo de taladrar. Una vez puesto en movimiento, se mantiene en marcha a mano, presionando y aliviando alternativamente la barra transversal a la que están sujetas las cuerdas, haciendo que las cuerdas se enrollen sobre el eje alternativamente en sentidos opuestos, mientras el disco pesado o volante de inercia da un impulso constante al eje del taladro en su movimiento de rotación."
});
