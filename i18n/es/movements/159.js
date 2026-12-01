M507.tr(159, {
  title: "Pedal, cordón y polea",
  lede: "Se pisa hacia abajo una tabla para el pie, llamada pedal. Un cordón tira de una clavija de un disco grande y lo hace girar. Un cordón solo puede tirar, así que el peso del disco lo hace seguir mientras el pedal vuelve a subir.",
  alt: "Un disco grande en un soporte a la izquierda tiene una clavija cerca del borde. Un cordón va desde la clavija hacia arriba y sobre una rueda pequeña, y luego baja recto hasta un pedal largo articulado en un soporte a la derecha.",
  parts: {
    treadle: { name: "Pedal", note: "Una tabla larga articulada en su extremo derecho. El pie pisa el extremo libre. El cordón está atado cerca del medio." },
    cord: { name: "Cordón", note: "Un cordón, atado al pedal y a la clavija. Puede tirar pero no puede empujar. Fíjate en cómo se desliza por él la marca roja." },
    wheel: { name: "Rueda pequeña", note: "Cambia el recorrido del cordón de vertical a lo largo del disco. Gira con el cordón, así que el cordón no roza." },
    disc: { name: "Disco", note: "La rueda grande que se hace girar. Su peso la mantiene en marcha mientras el cordón no tira." },
    peg: { name: "Muñequilla", note: "Una clavija corta en el disco, con el cordón atado. Fíjate en cómo da la vuelta en círculo." }
  },
  controls: { pin: { label: "Distancia de la muñequilla al centro", unit: "% del radio", presets: { 20: "Cerca del buje", 35: "Media", 50: "Cerca del borde" } } },
  speed: { label: "Velocidad del disco", unit: " rpm" },
  readouts: { drop: "Pedal", cord: "Cordón" },
  how: [
    "Pisa el pedal. La parte del cordón entre el pedal y la rueda pequeña se alarga. Así el cordón del otro lado es arrastrado hacia dentro, y tira de la clavija hacia arriba y alrededor. La marca roja se desliza por el cordón mientras se mueve.",
    "Un cordón puede tirar pero no puede empujar. Cuando la clavija ha pasado el punto más cercano a la rueda pequeña, el cordón ya no puede tirar. El peso del disco lo mantiene girando. El pedal sube y el cordón se afloja y cuelga. Cuando la clavija vuelve a llegar, el cordón se tensa y empieza el golpe siguiente.",
    "Prueba la clavija cerca del buje, luego cerca del borde. Cerca del borde, la clavija recorre un círculo mayor. Entonces el pedal tiene que bajar mucho más para hacerla girar."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Los soportes, la base y el poste alto que sostiene la rueda pequeña son inventados. La clavija está más cerca del buje que en el dibujo, para que el pedal no tenga que bajar tanto. El disco gira a velocidad constante, como lo haría una rueda pesada, y el pedal lo sigue. Las medidas y la cantidad de holgura del cordón son inventadas.",
  values: { "Slack": "Flojo", "Taut": "Tenso" },
  text: "Una modificación del 158, en la que se sustituye la biela por un cordón y una polea."
});
