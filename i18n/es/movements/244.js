M507.tr(244, {
  title: "Dinamómetro de fricción",
  lede: "Un dinamómetro mide cuánta potencia da una máquina. Una rueda en el eje de la máquina gira dentro de una mordaza. La mordaza está en una palanca larga, y del extremo de la palanca cuelgan pesas. Las pesas que mantienen la palanca nivelada te dicen con cuánta fuerza tira la rueda.",
  alt: "Una rueda sobre un eje gira dentro de una carcasa que cuelga de una palanca larga y horizontal. Tres pernos están sobre la palanca. Dos tacos pequeños están encima y debajo de la palanca, cerca de su extremo derecho. Del extremo derecho de la palanca cuelga, de unas cuerdas, un plato con unas pesas.",
  parts: {
    pulley: { name: "Polea", note: "Fija en el eje de la máquina que se prueba. Gira todo el tiempo. Fíjate en la franja roja." },
    blocks: { name: "Tacos de agarre", note: "Una carcasa alrededor de la polea. Los pernos la aprietan, así que roza con la polea e intenta girar con ella." },
    lever: { name: "Palanca", note: "Una barra larga fija a la carcasa. La polea la arrastra y las pesas tiran de ella hacia atrás." },
    scale: { name: "Plato y pesas", note: "Cuelga del extremo de la palanca. Añade pesas hasta que la palanca quede flotando nivelada entre los dos topes." }
  },
  controls: { w: { label: "Pesas en el plato", presets: { "3": "Muy ligero", "5": "Equilibrado", "7": "Muy pesado" } } },
  speed: { label: "Velocidad de la polea" },
  readouts: { l: "Palanca", p: "Potencia" },
  how: [
    "La polea gira dentro de la carcasa y roza con ella. El roce arrastra la carcasa, y la palanca con ella, en el sentido en que gira la polea. Las pesas del plato tiran de la palanca en sentido contrario.",
    "Si las pesas son demasiado ligeras, gana el roce y la palanca sube hasta el tope de arriba. Si son demasiado pesadas, la palanca baja hasta el tope de abajo. Cuando se igualan, la palanca flota nivelada entre los topes. Entonces las pesas te dicen la fuerza del roce. Multiplícala por lo rápido que gira la polea y tienes la potencia.",
    "Prueba Muy ligero, luego Equilibrado y luego Muy pesado, y fíjate en la palanca. Después cambia la velocidad de la polea con la palanca nivelada y mira cómo cambia la potencia."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown dibuja la polea, la carcasa, la palanca, los dos topes y el plato. La pared de la que cuelgan, los pernos, el número de pesas y la longitud de la palanca son inventados. Los pernos están ajustados para que un número fijo de pesas equilibre el roce. La palanca solo se inclina un poco, lo que permiten los topes. La potencia se calcula como peso por longitud de la palanca por velocidad de giro.",
  values: { "Level": "Nivelada", "Up": "Arriba", "Down": "Abajo" },
  text: "Un dinamómetro, o instrumento para averiguar la cantidad de efecto útil que da una fuerza motriz cualquiera. Se usa así: A es una polea bien torneada, fijada a un eje lo más cerca posible de la fuerza motriz. A esta polea se ajustan dos tacos de madera, o un taco de madera y una serie de correas sujetas a una banda o cadena, como en el dibujo, en lugar de un taco común. Los tacos, o el taco y las correas, están dispuestos de modo que se les pueda hacer morder o apretar la polea por medio de los tornillos y tuercas de la parte superior de la palanca, D. Para calcular la cantidad de fuerza transmitida por el eje, basta averiguar la cantidad de fricción del tambor, A, cuando está en movimiento, y el número de revoluciones que da. En el extremo de la palanca, D, cuelga un plato, B, en el que se colocan pesas. Los dos topes, C, C', sirven para mantener la palanca lo más horizontal posible. Ahora, supongamos que el eje está en movimiento: se aprietan los tornillos y se añaden pesas en B hasta que la palanca toma la posición que muestra el dibujo con el número de revoluciones requerido. Entonces el efecto útil sería igual al producto de las pesas multiplicado por la velocidad con que giraría el punto de suspensión de las pesas si la palanca estuviera unida al eje."
});
