M507.tr(361, {
  title: "Embrague de clavija para una polea",
  lede: "Un cordón hace girar una polea que está suelta en un eje. Desliza la polea a lo largo del eje y una clavija de su lado se encuentra con una clavija del eje, así que el eje gira con ella. Deslízala de vuelta y el eje queda libre otra vez. Es una forma sencilla de arrancar y parar una máquina mientras el eje motor sigue girando.",
  alt: "Dos ejes horizontales, uno sobre otro, cada uno apoyado en dos soportes verticales. El eje motor tiene un volante pesado en un extremo, una manivela en el otro y un tambor con ranura. Un cordón baja desde él hasta una polea del eje movido. Una palanca a la derecha desliza esa polea a lo largo de su eje. Una clavija se alza del eje movido y una segunda clavija sale del costado de la polea.",
  parts: {
    upper: { name: "Eje motor", note: "Lo gira la manivela. El volante pesado que lleva le ayuda a girar con suavidad." },
    cord: { name: "Cordón", note: "Va del tambor de arriba, baja y rodea la polea. La marca roja viaja sobre él." },
    pulley: { name: "Polea deslizante", note: "Está suelta en el eje movido, así que gira sin hacer girar el eje. También se desliza a lo largo de él." },
    shaft: { name: "Eje movido", note: "Solo gira cuando la clavija de la polea empuja la clavija del eje." },
    pins: { name: "Clavijas", note: "Una está de pie en el eje y otra sale de la polea. Fíjate en ellas. Cuando se tocan, el eje es arrastrado." },
    lever: { name: "Palanca", note: "Oscila en el soporte de la derecha. Su extremo se mete entre dos discos de la polea y la desliza." }
  },
  controls: { cl: { label: "Polea", options: { "0": "Suelta", "1": "Acoplada" } } },
  readouts: { u: "Eje motor", l: "Eje movido", s: "Polea desplazada" },
  how: [
    "Gira la manivela. El eje motor gira, y el cordón hace girar la polea de abajo a la misma velocidad. Pero la polea está suelta en el eje movido, así que el eje movido se queda quieto.",
    "Ahora pulsa Acoplada. La palanca desliza la polea a lo largo del eje, y la clavija de su costado entra en el camino de la clavija del eje. Después de una parte de vuelta, las clavijas se encuentran. La polea empuja el eje y se lo lleva con ella. Pulsa Suelta y las clavijas se separan, así que el eje va más lento y se detiene.",
    "Prueba Acoplada, luego Suelta. Fíjate en que las clavijas tienen que encontrarse antes de que el eje empiece, así que hay una pequeña espera. Por eso este embrague sencillo es mejor para máquinas lentas."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El tambor de arriba se hizo ancho para que el cordón se quede en él mientras la polea se desliza. Los soportes, la base, el apoyo de la palanca y todos los tamaños se añadieron o se inventaron. El roce hace que el eje movido se detenga cuando se suelta.",
  values: {},
  text: "Otra forma sencilla de embrague para poleas, formada por una clavija en el eje de abajo y una clavija en el costado de la polea. La polea se mueve a lo largo del eje por medio de una palanca o de otro modo, para llevar su clavija a tocar o dejar de tocar la clavija del eje."
});
