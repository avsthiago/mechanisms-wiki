M507.tr(404, {
  title: "Ciclógrafo con barra doblada",
  lede: "Un tornillo dobla una barra flexible hasta que su borde es parte de un círculo exacto. Un lápiz que recorre el borde dibuja entonces un arco que pasa por tres puntos elegidos. Nunca necesitas el centro del círculo, que puede estar muy lejos del papel.",
  alt: "Una barra recta sobre una hoja de papel con una placa vertical en cada extremo. Cada placa lleva un pequeño rodillo. Una barra curva y flexible, gruesa en el centro y delgada en los extremos, pasa bajo los rodillos. Un tornillo con mango de mariposa empuja el centro de la barra curva hacia fuera, y un lápiz dibuja a lo largo de su borde exterior.",
  parts: {
    frame: { name: "Barra recta", note: "La base de la herramienta, con una placa vertical en cada extremo. Cada placa lleva un pequeño rodillo que mantiene en su sitio un extremo de la barra flexible." },
    bar: { name: "Barra flexible", note: "Gruesa en el centro y con la mitad de grosor en los extremos. Esa forma hace que se doble en un círculo exacto, no en una curva más cerrada o más plana." },
    screw: { name: "Tornillo", note: "Se gira con su mango de mariposa. Empuja el centro de la barra flexible hacia fuera y la dobla." },
    pencil: { name: "Lápiz", note: "Recorre el borde exterior de la barra flexible. Fíjate en cómo pasa por los tres puntos oscuros." }
  },
  controls: { t: { label: "Arco que dibujar", options: { "80": "Plano", "92": "Medio", "104": "Curvo" } } },
  speed: { label: "Velocidad", unit: " arcos por min" },
  readouts: { n: "Vueltas del tornillo", r: "Radio" },
  how: [
    "Se marcan tres puntos del arco en el papel. Se gira el tornillo y empuja hacia fuera el centro de la barra flexible. Los rodillos retienen sus extremos, así que la barra se dobla. Cuando su borde toca los tres puntos, se pasa el lápiz a lo largo de él.",
    "Una barra de grosor uniforme se doblaría más en el centro y casi nada cerca de los extremos. Esta barra es gruesa donde el empuje la dobla con más fuerza y delgada donde el empuje es débil. Así cada parte se dobla la misma cantidad, y el borde es un círculo exacto en cualquier ajuste.",
    "Prueba un arco plano, luego uno curvo. Cuenta las vueltas de tornillo que hacen falta, y mira cómo el radio se hace más pequeño cuanto más se dobla la barra."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El papel, los tres puntos y el lápiz se han añadido. Los extremos de la barra flexible más allá de los rodillos están dibujados rectos, porque nada los dobla ahí. Los tamaños, la rosca del tornillo y la forma del mango son inventados. La herramienta sobresale del borde del papel para que el mango pueda girar.",
  text: "Otro ciclógrafo. La barra elástica arqueada se hace con la mitad de altura en los extremos que en el centro, y se forma de modo que su borde exterior coincida con un arco circular exacto cuando se dobla al máximo. Dados tres puntos del arco requerido, la barra se dobla hasta ellos por medio del tornillo, quedando cada extremo sujeto a la barra recta mediante un pequeño rodillo."
});
