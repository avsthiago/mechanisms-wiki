M507.tr(69, {
  title: "Impulsor de un diente",
  lede: "Una rueda pequeña con un solo diente hace girar una rueda grande dentada, un diente cada vez. Entre empujones, el borde redondo de la rueda pequeña queda entre dos dientes y mantiene quieta la rueda grande. Es una forma sencilla de hacer girar una rueda muy despacio, a pasos.",
  alt: "Una rueda grande con muchos dientes en punta todo alrededor, y una rueda pequeña y redonda en su parte superior derecha, ambas en ejes cortos de una placa vertical. La rueda pequeña tiene un diente corto y rojo entre dos huecos recortados.",
  parts: {
    drive: { name: "Engranaje motor", note: "Una rueda pequeña y redonda con un solo diente entre dos huecos recortados. Gira a velocidad constante. Fíjate en cómo el diente rojo empuja la rueda grande." },
    driven: { name: "Engranaje conducido", note: "Una rueda grande con dientes en punta todo alrededor. La franja oscura muestra cuánto ha girado." }
  },
  readouts: { in: "Engranaje motor", out: "Engranaje conducido" },
  how: [
    "La rueda pequeña gira a velocidad constante. Una vez por vuelta, su diente engancha un diente de la rueda grande. Empuja la rueda grande un diente y luego la suelta.",
    "El resto del tiempo el borde redondo de la rueda pequeña descansa entre dos dientes, tocando las dos puntas. Así la rueda grande no puede girar en ningún sentido. Los huecos recortados junto al diente dejan que las puntas pasen mientras la rueda grande se mueve.",
    "La rueda grande avanza un diente por cada vuelta de la rueda pequeña, así que gira muy despacio. Cuenta las vueltas y los dientes avanzados. Luego baja la velocidad al mínimo para ver cómo el diente toma el relevo del borde redondo."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La placa y los tamaños son inventados, y los huecos recortados se calcularon para que nada roce. Brown dibuja el diente sobresaliendo bastante más allá del borde redondo. Un diente tan largo empujaría la rueda grande más de un diente, y entonces el borde redondo chocaría con una punta. Por eso aquí el diente apenas sobresale del borde. Da a la rueda grande un pequeño golpe al empezar a empujar.",
  values: { " turns": " vueltas", " tooth": " diente", " teeth": " dientes" },
  text: "B, una rueda pequeña con un diente, es la motriz, y su circunferencia, al entrar entre los dientes de la rueda A, sirve de seguro o tope mientras el diente de la rueda pequeña no está actuando."
});
