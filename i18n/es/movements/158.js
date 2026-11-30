M507.tr(158, {
  title: "Pedal y disco",
  lede: "Una tabla para el pie, llamada pedal, se pisa hacia abajo y se deja subir otra vez. Una varilla la une a una clavija de un disco pesado, y la clavija arrastra el disco una y otra vez. Así un pie que solo sube y baja puede mantener una rueda girando, como en una máquina de coser antigua o en el torno de un alfarero.",
  alt: "Un disco redondo grande en un eje, sostenido por un poste detrás. Una clavija cerca del borde del disco lleva una varilla delgada que baja inclinada hasta una tabla larga. La tabla está articulada a un bloque a la derecha y su extremo libre sobresale hacia la izquierda.",
  parts: {
    treadle: { name: "Pedal", note: "Una tabla larga articulada en el extremo derecho. El pie pisa el extremo libre de la izquierda, así que la tabla sube y baja." },
    rod: { name: "Biela", note: "Una barra delgada desde el pedal hasta la clavija del disco. Se inclina hacia un lado y luego hacia el otro mientras el disco gira." },
    pin: { name: "Muñequilla", note: "La clavija en la cara del disco. Da vueltas en círculo. Fíjate en ella." },
    disc: { name: "Disco", note: "Una placa redonda y pesada en un eje. La franja oscura muestra cuánto ha girado. Su peso lo mantiene en movimiento en los dos momentos en que la varilla no puede hacerlo girar." }
  },
  controls: { r: { label: "Distancia de la clavija al centro", presets: { 30: "Cerca", 45: "Media", 75: "Lejos", 106: "Muy lejos" } } },
  readouts: { t: "Pedal", s: "Oscilación", n: "Disco" },
  how: [
    "La clavija da vueltas en círculo. La varilla tira del extremo del pedal hacia arriba y lo empuja hacia abajo, así que la tabla se balancea sobre su articulación. Una vuelta del disco hace una bajada y una subida.",
    "Arriba y abajo de cada recorrido, la varilla apunta directo al centro del disco. Entonces empujar a lo largo de la varilla no puede hacer girar el disco, así que el peso del propio disco lo lleva más allá. Por eso el disco es pesado.",
    "Prueba Cerca, luego Media, luego Lejos. Una clavija cerca del centro hace que el pedal oscile solo un poco. Una clavija lejos lo hace oscilar mucho. Mira la lectura de la oscilación."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. En el modelo, el control de velocidad hace girar el disco y el pedal lo sigue, lo que da el mismo movimiento que un pie que mueve el pedal. Un pie real necesitaría el peso del disco para pasar los dos puntos muertos. El poste, el eje, la base, el bloque de la articulación, las clavijas y todas las medidas son inventados.",
  values: { " turns": " vueltas" },
  text: "El movimiento curvilíneo alternativo del pedal da un movimiento circular al disco. Se puede sustituir el disco por una manivela."
});
