M507.tr(417, {
  title: "Eje acodado y varilla oscilante",
  lede: "Al girar una manivela, una corredera se mueve de un lado a otro en línea recta. El extremo del eje está doblado, y ese extremo doblado describe un cono al girar. Una varilla colgada de él pasa ese balanceo a la corredera.",
  alt: "Un eje con una manivela gira en un cojinete de un pedestal. Su extremo izquierdo está doblado un poco hacia abajo y lleva un manguito en lo alto de una varilla inclinada. El pie de la varilla está en una rótula de una corredera larga sobre la base.",
  parts: {
    shaft: { name: "Eje acodado", note: "Lo hace girar la manivela. Su extremo izquierdo está doblado, así que ese extremo describe un cono. Fíjate en el pomo rojo de la manivela." },
    rod: { name: "Varilla y manguito", note: "El manguito de arriba encaja sobre el extremo doblado y puede girar en él. La varilla cuelga del manguito." },
    slide: { name: "Corredera", note: "Solo puede moverse a izquierda y derecha entre sus guías. El pie de la varilla pasa por una bola que gira en una cavidad de la corredera." }
  },
  controls: { bend: { label: "Cuánto está doblado el extremo", presets: { "5": "Un poco", "10": "Más", "15": "Como en el dibujo" } } },
  readouts: { x: "Corredera", st: "Carrera" },
  how: [
    "Gira la manivela y mira el extremo doblado del eje. Apunta hacia abajo y a la izquierda, luego hacia delante, luego hacia arriba, luego hacia atrás. El manguito que lleva gira con él, pero no gira sobre sí mismo con el eje.",
    "Cuando el extremo doblado apunta hacia abajo, el manguito está bajo y a la derecha, y la varilla está casi vertical. Media vuelta después el extremo apunta hacia arriba, y la varilla se inclina mucho hacia la izquierda. El pie de la varilla solo puede ir por la corredera, así que la corredera es empujada a la izquierda y tirada de vuelta a la derecha una vez por vuelta.",
    "Cuanto más doblado está el extremo, más se balancea el manguito y más larga es la carrera de la corredera. Prueba un poco de doblez, luego el doblez como en el dibujo, y compara la carrera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El pie de la varilla entra y sale un poco de su bola al oscilar, porque una varilla fija por los dos extremos no podría seguir el extremo doblado en toda la vuelta; el dibujo de Brown no muestra lo honda que es la cavidad. Las guías de la corredera, la base y los collares del eje son inventados.",
  text: "Movimiento circular continuo convertido en rectilíneo alternativo. El eje, A, que trabaja en un cojinete fijo, D, está doblado en un extremo, y ajustado para girar en una cavidad del extremo superior de una varilla, B, cuyo extremo inferior trabaja en una cavidad de la corredera, C. Las líneas de puntos muestran la posición de la varilla, B, y de la corredera, cuando el eje ha dado media revolución desde la posición mostrada en líneas gruesas."
});
