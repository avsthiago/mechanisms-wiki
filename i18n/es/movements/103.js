M507.tr(103, {
  title: "Tornillo y corredera",
  lede: "Un tornillo largo se gira con una manivela. Un bloque que lo rodea no puede girar, así que el tornillo lo empuja a lo largo. Así mueve un torno o un tornillo de banco algo en línea recta, despacio y con exactitud.",
  alt: "Un tornillo largo y horizontal pasa por una placa vertical a la izquierda, con una manivela por fuera. Un bloque con un agujero para el tornillo está sobre un carril recto debajo. Una franja roja en el bloque muestra dónde está.",
  parts: {
    screw: { name: "Tornillo", note: "Una barra larga con una rosca enrollada. Fíjate en la franja roja de su extremo para contar las vueltas." },
    crank: { name: "Manivela", note: "Hace girar el tornillo a mano. En una máquina de verdad podría hacerlo un motor." },
    slide: { name: "Corredera", note: "Un bloque con un agujero roscado, llamado tuerca, alrededor del tornillo. Va sobre un carril y no puede girar. Fíjate en la franja roja: muestra cuánto se ha movido la corredera." }
  },
  controls: { dir: { label: "Giro", options: { fwd: "Hacia delante", back: "Hacia atrás", both: "De ida y vuelta" } } },
  readouts: { t: "Giro del tornillo", s: "Avance de la corredera" },
  how: [
    "Gira la manivela y el tornillo da vueltas. La corredera tiene un agujero roscado alrededor del tornillo, pero va sobre un carril y no puede girar con él. Así que la rosca la empuja a lo largo, como una tuerca que corre por un perno.",
    "En una vuelta del tornillo, la corredera avanza exactamente la distancia de una rosca a la siguiente. Dos vueltas la mueven el doble. Las marquitas del carril están separadas por esa distancia, así que puedes contarlas. Gira el tornillo al otro lado y la corredera vuelve.",
    "Prueba Hacia delante. La corredera avanza hasta acercarse al final del tornillo, y entonces el tornillo se detiene. Ahora prueba Hacia atrás, y luego De ida y vuelta. Compara las vueltas con los milímetros avanzados."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La manivela, el carril, la base, el tamaño de la rosca y las marcas de la regla son inventados. Brown muestra solo un extremo cuadrado en el tornillo para una manivela. El tornillo gira en un agujero de una placa, como en el dibujo, y su otro extremo queda libre. En el modelo el tornillo deja de girar cuando la corredera se acerca a cualquiera de los extremos.",
  values: { " turns": " vueltas" },
  text: "Movimiento rectilíneo de la corredera producido por la rotación del tornillo."
});
