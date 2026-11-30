M507.tr(348, {
  title: "Dos carreras por vuelta",
  lede: "Un disco con dos ranuras que se cruzan en ángulo recto gira sobre un eje. Dos pasadores de una varilla larga están uno en cada ranura. La varilla sube y baja dos veces por cada vuelta del disco, lo cual es útil donde una pieza debe trabajar más rápido de lo que gira el eje.",
  alt: "Un disco redondo con una ranura en forma de cruz gira sobre un eje. Una varilla larga y vertical cruza su cara. Dos pasadores de la varilla se mueven en los dos brazos de la cruz, y el extremo superior de la varilla se desliza sobre un pasador fijo sujeto en una ranura larga.",
  parts: {
    disc: { name: "Disco ranurado", note: "Gira sobre el eje. Tiene dos ranuras que se cruzan en ángulo recto en el centro." },
    rod: { name: "Biela", note: "La barra larga y vertical que hace el trabajo. Fíjate en que sube y baja dos veces por cada vuelta del disco." },
    slides: { name: "Correderas", note: "Dos bloques pequeños, uno en cada ranura. Cada uno está unido a la varilla por un pasador y se desliza hacia dentro y hacia fuera al girar el disco." },
    guide: { name: "Pasador guía", note: "No se mueve. Corre en la ranura larga del extremo superior de la varilla y mantiene la varilla vertical." }
  },
  controls: { gap: { label: "Distancia entre los dos pasadores", presets: { 36: "Estrecha", 56: "Media", 66: "Ancha" } } },
  speed: { label: "Velocidad" },
  readouts: { turns: "Girado", strokes: "Carreras de la varilla", h: "Altura de la varilla" },
  how: [
    "El disco gira y las dos correderas se mueven hacia dentro y hacia fuera a lo largo de sus ranuras. Están fijadas a la varilla por pasadores, así que la arrastran arriba y abajo. Los brazos de las ranuras forman un ángulo recto, así que mientras una corredera está cerca del centro, la otra está lejos.",
    "Primero una ranura tira de la varilla hacia abajo, luego la otra la empuja hacia arriba. Cada una tiene su turno en media vuelta del disco. Así, la varilla hace dos carreras completas en una vuelta. La misma idea movía la aguja de una máquina de coser y las hojas de una sierra.",
    "El control cambia la distancia entre los dos pasadores. Prueba una distancia estrecha, luego una ancha, y mira cuánto recorre la varilla. El número de carreras no cambia."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown no muestra qué sujeta la varilla, así que se añadió un pasador fijo en una ranura larga en el extremo superior de la varilla para mantenerla vertical. La varilla se inclina un poco al moverse, porque debe oscilar un poco para que los dos pasadores sigan en sus ranuras. El eje, el soporte detrás de él y todos los tamaños son inventados.",
  values: { " turns": " vueltas" },
  text: "Modo de obtener dos movimientos alternativos de una varilla con una revolución de un eje, patentado en 1836 por B. F. Snyder, que se ha usado para accionar la aguja de una máquina de coser, por J. S. McCurdy, y también para mover un grupo de sierras. El disco, A, en el eje central giratorio tiene dos ranuras, a, a, que se cruzan en ángulo recto en el centro, y a la biela, B, van unidas dos correderas articuladas, c, c, una trabajando en cada ranura."
});
