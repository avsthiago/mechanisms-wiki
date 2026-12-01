M507.tr(6, {
  title: "Segmento oscilante y correas cruzadas",
  lede: "Una palanca balancea una media rueda arriba y abajo. Una correa atada a la media rueda hace girar dos poleas que hay debajo, primero en un sentido y luego hacia atrás. Las poleas giran más que la palanca.",
  alt: "Una barra horizontal con un pomo en cada extremo, fija a una media rueda que cuelga bajo su pivote. Dos tramos de correa salen de la media rueda, se cruzan y bajan hasta dos poleas con radios. La correa pasa por fuera de cada polea y por abajo de una a otra.",
  parts: {
    lever: { name: "Palanca y media rueda", note: "Una barra con un pomo en cada extremo, fija a una media rueda, llamada segmento. Se balancean juntas sobre un mismo pivote." },
    belt: { name: "Correa", note: "Una banda con los dos extremos atados a la media rueda. Se cruza, pasa por las dos poleas y por abajo entre ellas." },
    pulleys: { name: "Poleas", note: "Dos ruedas con radios del mismo tamaño. Fíjate en el radio rojo de cada una: siempre giran en el mismo sentido." }
  },
  controls: { swing: { label: "Cuánto se balancea la palanca", presets: { "10": "10°", "25": "25°", "40": "40°" } } },
  speed: { label: "Velocidad del balanceo", unit: " por min" },
  readouts: { lev: "Palanca", pul: "Poleas" },
  how: [
    "Empuja un pomo hacia abajo y la media rueda se balancea. Un extremo de la correa se enrolla en su borde y el otro se suelta. Las dos poleas giran. Balancea la palanca hacia atrás y giran hacia atrás.",
    "La correa es una sola banda, así que todas sus partes se mueven la misma distancia. La media rueda es más grande que las poleas. Por eso, cuando la palanca se balancea un poco, las poleas giran más. Las dos poleas están del mismo lado del lazo de la correa, así que giran en el mismo sentido.",
    "La correa nunca queda floja. Lo que suelta un extremo, lo recoge el otro, así que el lazo mantiene el mismo largo. Prueba 10°, luego 40°, y fíjate en cómo los radios rojos giran más que la palanca."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown no dice cómo se fija la correa. Aquí es una sola banda con los dos extremos atados a la media rueda cerca de la palanca, y se agarra a cada polea sin resbalar. En una máquina de verdad también podría clavarse al borde de cada polea. Los tamaños, el tablero de atrás y los ejes son inventados.",
  text: "Dando un movimiento de vaivén a la palanca sujeta al segmento semicircular, la correa unida a dicho segmento imprime un movimiento giratorio alternativo a las dos poleas de abajo."
});
