M507.tr(365, {
  title: "Barra entre rodillos cruzados",
  lede: "Una barra redonda está sujeta entre dos rodillos que se cruzan en diagonal. Cuando los rodillos giran, la barra se desliza y gira al mismo tiempo. Alimentar una barra así le da un movimiento constante como de tornillo sin tallarle una rosca.",
  alt: "Una barra redonda vertical apretada entre dos rodillos largos, uno delante y otro detrás. Los rodillos están inclinados en sentidos opuestos, así que se cruzan como una X estrecha. Una marca roja en la barra muestra cómo se desliza y gira.",
  parts: {
    front: { name: "Rodillo delantero", note: "Un rodillo largo apretado contra el frente de la barra. Está inclinado, así que su superficie roza la barra en diagonal." },
    back: { name: "Rodillo trasero", note: "Apretado contra la parte de atrás de la barra e inclinado en el otro sentido. Gira al revés que el rodillo delantero, como hace un par de rodillos que aprietan." },
    rod: { name: "Barra", note: "Solo la sujetan los dos rodillos. Fíjate en la marca roja: sube o baja y gira a la vez." }
  },
  controls: { d: { label: "Inclinación de los rodillos", presets: { "0": "Recto", "15": "Como en el dibujo", "45": "Fuerte" } } },
  readouts: { v: "La barra se desliza", w: "La barra gira" },
  how: [
    "Los dos rodillos giran, en sentidos opuestos. En el punto donde cada uno toca la barra, su superficie se mueve en ángulo recto con su propio eje. Como los ejes están inclinados, ese movimiento va en diagonal sobre la barra.",
    "Un empujón en diagonal tiene dos partes. La parte hacia arriba o hacia abajo desliza la barra a lo largo. La parte lateral hace rodar la barra. El rodillo delantero empuja el frente de la barra en un sentido y el trasero empuja la parte de atrás en el otro, así que los dos trabajan juntos para hacerla girar. La barra no resbala en ningún rodillo. Así que su superficie se mueve igual que las superficies de los rodillos, y la marca roja sigue un camino con forma de tornillo.",
    "El modelo hace girar los rodillos al revés cada vez que la barra llega al final de su recorrido. Prueba Recto, donde la barra solo se desliza. Luego prueba Fuerte, donde gira rápido y se desliza despacio."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown muestra solo los rodillos y la barra. Los soportes inclinables, los postes y los pies se inventaron para sujetarlos, y los tamaños también. Unos rodillos reales necesitarían resortes para apretar la barra y un mecanismo que los hiciera girar. Aquí los rodillos simplemente giran al revés al final del recorrido de la barra para que nunca se salga.",
  values: {},
  text: "Barra cilíndrica dispuesta entre dos rodillos cuyos ejes son oblicuos entre sí. La rotación de los rodillos produce en la barra un movimiento longitudinal y otro giratorio."
});
