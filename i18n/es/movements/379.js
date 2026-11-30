M507.tr(379, {
  title: "Taladro de mordaza",
  lede: "Un armazón en forma de C sujeta un taladro de mano sobre una placa. Una manivela hace girar el taladro, y un tornillo de abajo empuja la placa hacia arriba contra él. Hace un agujero donde no hay sitio para una taladradora.",
  alt: "Un armazón metálico en forma de C. Arriba, una manivela hace girar un taladro que apunta hacia abajo. Debajo, una placa descansa sobre el extremo de un tornillo que baja por el brazo inferior hasta un asa de mariposa. El taladro está haciendo un agujero en la placa.",
  parts: {
    frame: { name: "Armazón en C", note: "Sujeta el taladro arriba y el tornillo abajo. La pieza de trabajo está en el hueco entre ellos." },
    drill: { name: "Manivela y taladro", note: "La manivela hace girar la broca. Fíjate en la banda roja del taladro para verla girar." },
    screw: { name: "Tornillo de avance", note: "Gira en el brazo inferior y sube un poco en cada vuelta. Levanta la placa contra el taladro." },
    plate: { name: "Placa", note: "La pieza de trabajo. Una mancha oscura encima muestra el agujero que se está haciendo." }
  },
  controls: { feed: { label: "Cuánto muerde el taladro", options: { "0.5": "Poco", "1": "Medio", "2": "Mucho" } } },
  speed: { label: "Velocidad de la manivela" },
  readouts: { d: "Manivela", s: "Tornillo de avance", h: "Profundidad del agujero" },
  how: [
    "Gira la manivela y el taladro gira. El tornillo de abajo gira despacio y levanta la placa. Cuando la placa toca la broca que gira, la broca empieza a hacer un agujero.",
    "El tornillo es el que empuja. Una vuelta del tornillo mueve la placa una distancia pequeña y fija, así que la broca entra la misma cantidad pequeña cada vez. Por eso el taladro puede apretar muy fuerte sin resbalar. Cuando el agujero ya atraviesa, el tornillo se desenrosca y se sujeta una placa nueva.",
    "Prueba Poco, Medio y Mucho. Si muerde mucho, el tornillo gira más rápido por cada vuelta de la manivela, así que el agujero se hace más hondo antes."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El armazón, la placa, la rosca y la broca se dibujan de forma simple, y todos los tamaños se inventaron. En el uso real una persona gira a mano tanto la manivela como el tornillo. Aquí el tornillo gira solo a la velocidad justa para ir con la manivela. La placa se queda quieta en el extremo del tornillo y se cambia cuando el agujero atraviesa.",
  values: {},
  text: "Taladros de mordaza portátiles. En el 379 el tornillo de avance está frente al taladro, y en el 380 el husillo del taladro pasa por el centro del tornillo de avance."
});
