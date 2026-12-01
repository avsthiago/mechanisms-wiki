M507.tr(393, {
  title: "Pulido de lentes",
  lede: "Un cuenco con polvo de pulir se apoya sobre una cúpula de vidrio. Un eje que gira lleva el cuenco alrededor de la cúpula, y el cuenco también gira sobre sí mismo. Cada parte del cuenco toca una parte distinta del vidrio, así que la cúpula se desgasta por igual.",
  alt: "Una cúpula de vidrio sobre una mesa de madera. Un cuenco está sobre la cúpula y lo sujeta un brazo doblado que cuelga de un eje giratorio que termina arriba en un disco plano.",
  parts: {
    shaft: { name: "Eje y disco", note: "El eje está en vertical sobre el centro de la cúpula y gira. El disco plano de arriba es donde se aplica el giro." },
    arm: { name: "Brazo oscilante", note: "Cuelga del eje y gira con él. Su extremo inferior sujeta el cuenco con una rótula." },
    cup: { name: "Cuenco de pulir", note: "Contiene el polvo de pulir. La rótula le permite inclinarse y girar. Fíjate en el punto rojo para ver cómo gira sobre sí mismo." },
    lens: { name: "Cúpula de vidrio", note: "La pieza que se pule. Se queda quieta. La línea roja muestra por dónde ha pasado el borde del cuenco." }
  },
  controls: { tilt: { label: "Distancia al centro", presets: { "8": "Pequeña", "16": "Media", "28": "Grande" } } },
  readouts: { sh: "Eje", dr: "Deriva del cuenco" },
  how: [
    "El eje gira y lleva el brazo con él. El brazo sujeta el cuenco algo desplazado a un lado del eje, así que el cuenco no se queda quieto sobre la cúpula. Da vueltas por la parte de arriba.",
    "Como el cuenco está sujeto con una rótula, no solo da vueltas alrededor. También gira sobre su propio eje. El punto rojo del cuenco avanza alrededor del cuenco cada vez que el eje da una vuelta. La línea roja sobre el vidrio muestra que el cuenco nunca pasa dos veces exactamente por el mismo camino, porque el dibujo gira poco a poco.",
    "Ese es el objetivo: el mismo punto del cuenco no roza siempre el mismo punto del vidrio. Prueba Pequeña, luego Grande. Cuanto mayor es el círculo, más rápido gira el dibujo."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Las patas de la mesa, el poste y la viga que sujetan el eje son inventados para que se sostenga. El cuenco gira sobre su rótula movido por el vidrio, sin girar alrededor de su propio eje. La línea roja se traza desde un punto del borde del cuenco.",
  text: "Dispositivo para pulir lentes y cuerpos de forma esférica. El material de pulir está en un cuenco unido, mediante una articulación de rótula y una pieza de metal doblada, a un eje vertical giratorio colocado concéntrico con el cuerpo que se va a pulir. El cuenco está colocado de forma excéntrica, y por ello tiene un movimiento rotativo independiente alrededor de su eje sobre la junta universal, además de girar alrededor del eje común del eje y del cuerpo que se va a pulir. Esto evita que las partes de la superficie del cuenco entren en contacto repetidamente con las mismas partes de la superficie de la lente o de otro cuerpo."
});
