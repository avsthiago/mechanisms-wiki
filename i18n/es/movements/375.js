M507.tr(375, {
  title: "Molino de ruedas de canto",
  lede: "Dos ruedas pesadas de piedra ruedan y ruedan en una cubeta poco profunda. Trituran o muelen lo que haya en la cubeta. Un eje horizontal hace girar un eje vertical por medio de engranajes cónicos, y el eje vertical lleva las ruedas.",
  alt: "Un armazón cuadrado está sobre una cubeta redonda. Un eje vertical en el armazón lleva un eje horizontal con una rueda pesada en cada extremo. Las ruedas están en la cubeta. Arriba, un engranaje cónico grande y plano en el eje vertical engrana con uno más pequeño en un eje horizontal.",
  parts: {
    drive: { name: "Engranajes cónicos y ejes", note: "El eje horizontal hace girar el vertical por medio de dos engranajes cónicos. El eje vertical gira más despacio que el horizontal. Fíjate en la aguja roja en el extremo del eje horizontal." },
    runner: { name: "Ruedas de canto", note: "Las dos ruedas pesadas. Cada una rueda en la cubeta y también gira alrededor del eje vertical. La franja roja de cada una muestra lo rápido que gira." },
    axle: { name: "Eje y cubo", note: "Una barra horizontal que pasa por un bloque del eje vertical. Cada rueda gira libre en un extremo de ella." },
    pan: { name: "Cubeta", note: "La artesa redonda donde ruedan las ruedas. Se queda quieta. El grano que se va a triturar está en su fondo." }
  },
  controls: { slide: { label: "Deslizar el eje hacia un lado", presets: { "-14": "Rueda derecha hacia dentro", "-3.75": "Caminos iguales", "0": "Como en el dibujo", "14": "Rueda izquierda hacia dentro" } } },
  speed: { label: "Velocidad del eje horizontal" },
  readouts: { l: "Rueda izquierda", r: "Rueda derecha", s: "Eje motor" },
  how: [
    "El eje horizontal de arriba hace girar el engranaje grande y plano. El engranaje grande está en el eje vertical, así que lleva el eje con las ruedas dando vueltas y vueltas. Las ruedas de los extremos del eje ruedan en un círculo por la cubeta.",
    "El engranaje grande tiene el doble de dientes que el pequeño, así que el eje vertical da una vuelta por cada dos vueltas del eje horizontal. Cada rueda rueda sin resbalar, así que una rueda que está más lejos del eje tiene más camino que recorrer y gira más rápido. Mira las franjas rojas.",
    "Prueba a deslizar el eje. Elige Rueda derecha hacia dentro, luego Rueda izquierda hacia dentro, y mira qué rueda gira más rápido. Las dos ruedas están a distinta distancia del eje, así que giran a distintas velocidades."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Las ruedas se dibujan a distancias algo distintas del eje, y eso se mantiene. El armazón, la forma de la cubeta, los cojinetes y los tamaños se inventaron. El eje horizontal lleva una aguja para que veas que gira. La cubeta está vacía. En un molino real las ruedas también rozan de lado sobre el grano, porque el borde exterior de cada rueda tiene más camino que recorrer que el interior.",
  values: {},
  text: "Par de ruedas de canto o moledoras para triturar o moler. Los ejes están conectados con un eje vertical, y las ruedas o moledoras corren en una cubeta o artesa anular."
});
