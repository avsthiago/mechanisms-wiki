M507.tr(484, {
  title: "Espiral en un cilindro",
  lede: "Una cuchilla ancha está enrollada en un tambor, como la rosca de un tornillo. Cuando el viento o el agua corre a lo largo del tambor, empuja la cuchilla inclinada y el tambor gira. El eje puede entonces mover una máquina.",
  alt: "Un tambor en un eje entre dos soportes, con una cuchilla ancha en espiral enrollada en él. Puntos azules corren a lo largo del tambor, de izquierda a derecha.",
  parts: {
    blade: { name: "Cuchilla en espiral", note: "Una cuchilla fina enrollada en el tambor, como la rosca de un tornillo. La corriente empuja su cara inclinada." },
    drum: { name: "Tambor", note: "Lleva la cuchilla y gira con ella. Fíjate en la franja roja para verlo dar vueltas." },
    shaft: { name: "Eje", note: "Pasa por el tambor y gira en los dos soportes. Lleva el giro hacia fuera, hasta una máquina." }
  },
  controls: { turns: { label: "Cuchilla", options: { "0.5": "Media vuelta", "1": "Una vuelta", "2": "Dos vueltas" } } },
  readouts: { v: "Flujo", r: "Tambor" },
  speed: { label: "Flujo", unit: " de 30" },
  how: [
    "El agua corre a lo largo del tambor, de un extremo al otro. Cada trozo de agua se encuentra con la cuchilla inclinada y la empuja. Un empuje sobre una inclinación es en parte un empuje hacia el lado, así que la cuchilla gira y el tambor gira con ella.",
    "Mira los puntos. Se mueven en líneas rectas y nunca atraviesan la cuchilla. Al girar el tambor, la cuchilla parece deslizarse junto con el agua, como un tornillo girando en una tuerca. En una vuelta del tambor, el agua avanza una vuelta de la cuchilla.",
    "Prueba la cuchilla. Con media vuelta de cuchilla, el tambor gira despacio. Con dos vueltas, las vueltas están más juntas, así que el tambor tiene que girar más rápido para seguir el mismo flujo."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La base, el flujo y su velocidad son inventados. Aquí el tambor gira exactamente al mismo ritmo que el flujo. Uno real resbala un poco y gira algo más despacio, y necesita una corriente más fuerte para mover una carga.",
  values: {},
  text: "Una espiral enrollada alrededor de un cilindro para convertir el movimiento del viento o de una corriente de agua en movimiento rotatorio."
});
