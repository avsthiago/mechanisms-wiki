M507.tr(242, {
  title: "Freno de cinta",
  lede: "Una cinta rodea una rueda y una palanca la aprieta. Cuanto más fuerte tiras de la palanca, más se agarra la cinta y más despacio gira la rueda. Las grúas lo usan para sujetar una carga pesada que va bajando.",
  alt: "Una rueda grande sobre un eje corto, con una cinta plana enrollada en su borde. Los dos extremos de la cinta están sujetos con pasadores a una palanca que sale hacia la derecha. Una franja roja marca la rueda.",
  parts: {
    wheel: { name: "Rueda de freno", note: "La rueda que hay que frenar. Mira la franja roja para ver lo rápido que gira." },
    strap: { name: "Cinta", note: "Una banda plana alrededor de la rueda. Cuando se tensa, roza contra el borde y frena la rueda." },
    lever: { name: "Palanca", note: "Gira sobre un pasador fijo. Los dos extremos de la cinta están sujetos a ella, cerca de ese pasador." }
  },
  controls: { pull: { label: "Tirón de la palanca", presets: { "0": "Soltar", "30": "Suave", "75": "Fuerte" } } },
  speed: { label: "Velocidad de la rueda con la cinta floja" },
  readouts: { w: "Rueda", t: "Tirón de la cinta" },
  how: [
    "La rueda gira y la cinta la rodea. La cinta tiene dos extremos. Los dos están sujetos a la palanca, uno a cada lado de su pasador. Cuando tiras hacia abajo del extremo de la palanca, esta gira sobre su pasador.",
    "Al girar la palanca, los dos pasadores se mueven y la cinta queda demasiado corta para el lazo que tiene que hacer. Aprieta la rueda. El roce entre la cinta y el borde sujeta la rueda. Cuanto más fuerte es el tirón, más fuerte es el apretón.",
    "Prueba Soltar, luego Suave y luego Fuerte. Con un tirón suave la rueda solo va más despacio. Con un tirón fuerte se detiene. Suelta otra vez y se acelera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown solo muestra la rueda, la cinta y la palanca. El soporte, el pasador sobre el que gira la palanca, el eje y los tamaños son inventados. Algo tiene que empujar la rueda, así que el modelo le da un empuje constante, como haría una carga que va bajando. La forma en que la rueda se frena es una estimación sencilla, no una medida.",
  values: {},
  text: "Un freno usado en grúas y máquinas de elevación. Al tirar hacia abajo del extremo de la palanca, los extremos de la cinta del freno se acercan entre sí y la cinta se aprieta sobre la rueda de freno."
});
