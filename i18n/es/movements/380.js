M507.tr(380, {
  title: "Taladro de mordaza con tornillo de avance hueco",
  lede: "Un armazón en forma de C sujeta un taladro de mano sobre una placa. El eje del taladro pasa justo por el medio de un tornillo hueco. Al girar el tornillo, el taladro baja contra la pieza de trabajo.",
  alt: "Un armazón metálico en forma de C. Una manivela arriba hace girar el eje de un taladro que pasa hacia abajo por un tornillo del brazo superior. Un asa de mariposa está en el tornillo. El taladro apunta hacia abajo a una placa que descansa en el brazo inferior.",
  parts: {
    frame: { name: "Armazón en C", note: "Sujeta el tornillo arriba y la pieza de trabajo abajo. La placa descansa en el brazo inferior." },
    drill: { name: "Manivela y taladro", note: "La manivela hace girar el eje del taladro, que baja por el medio del tornillo. Fíjate en la banda roja del collar para verlo girar." },
    screw: { name: "Tornillo de avance", note: "Un tornillo hueco en el brazo superior. En cada vuelta baja un poco y empuja el taladro con él." },
    plate: { name: "Placa", note: "La pieza de trabajo. Una mancha oscura encima muestra el agujero que se está haciendo." }
  },
  controls: { feed: { label: "Cuánto muerde el taladro", options: { "0.5": "Poco", "1": "Medio", "2": "Mucho" } } },
  speed: { label: "Velocidad de la manivela" },
  readouts: { d: "Manivela", s: "Tornillo de avance", h: "Profundidad del agujero" },
  how: [
    "Gira la manivela y el eje del taladro gira. Al mismo tiempo el asa de mariposa gira despacio. El asa hace girar el tornillo, y el tornillo baja por el brazo superior. El taladro se hunde con él hasta que la broca corta la placa.",
    "El eje pasa por el medio del tornillo, así que el taladro y el tornillo comparten una sola línea. La fuerza de empuje va recta por el eje y no dobla el armazón. El tornillo gira en el armazón, y el eje gira dentro del tornillo, así que los dos giran a distinta velocidad. Cuando el agujero ya atraviesa, el tornillo se desenrosca y se pone una placa nueva.",
    "Prueba Poco, Medio y Mucho. Si muerde mucho, el tornillo gira más rápido por cada vuelta de la manivela, así que el agujero se hace más hondo antes."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La rosca, el collar y la broca se dibujan de forma simple, y todos los tamaños se inventaron. En el uso real una persona gira tanto la manivela como el asa. Aquí el asa gira sola a la velocidad justa para ir con la manivela. La placa descansa quieta en el brazo inferior y se cambia cuando el agujero atraviesa.",
  values: {},
  text: "Taladros de mordaza portátiles. En el 379 el tornillo de avance está frente al taladro, y en el 380 el husillo del taladro pasa por el centro del tornillo de avance."
});
