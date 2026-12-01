M507.tr(231, {
  title: "Biela de arrastre",
  lede: "Dos manivelas de ejes distintos están unidas por una biela. Cuando un eje gira, la biela arrastra la otra manivela dando la vuelta entera con él. El segundo eje gira más rápido y más despacio que el primero.",
  alt: "Dos ejes paralelos uno al lado del otro, pero no en línea. Cada uno lleva una manivela, y una biela larga une los extremos de las dos manivelas.",
  parts: {
    drive: { name: "Manivela motriz", note: "Fija al primer eje, que gira a velocidad constante." },
    link: { name: "Biela", note: "Una barra que une los extremos de las dos manivelas. Arrastra la segunda manivela." },
    driven: { name: "Manivela movida", note: "Fija al segundo eje. Da la vuelta entera, pero no a velocidad constante." },
    pin: { name: "Pasadores", note: "Sujetan la biela a las manivelas. Fíjate en cómo dan vueltas." }
  },
  controls: { gap: { label: "Distancia entre los ejes", unit: " mm", presets: { 0: "Ninguna", 15: "Pequeña", 25: "Media", 40: "Grande" } } },
  readouts: { in: "Motriz", out: "Movida" },
  how: [
    "Gira el primer eje y mira la biela. Está atada al extremo de cada manivela, así que cuando un pasador da vueltas, el otro tiene que seguirlo. La segunda manivela es arrastrada con él, una vuelta entera cada vez.",
    "Los dos ejes están uno al lado del otro, no en línea. Así la biela tira de la segunda manivela con un ángulo que cambia. Cuando el tirón va casi a lo largo de la manivela, esta gira despacio. Cuando el tirón es de lado, gira rápido. La lectura de Movida sube y baja mientras la de Motriz se mantiene igual.",
    "Prueba el control de la distancia. Sin distancia, los ejes están en línea y los dos giran a la misma velocidad. Cuanto mayor es la distancia, más acelera y frena el segundo eje."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown dibuja los ejes en el aire, así que no hay cojinetes dibujados. Las manivelas y la biela están en capas planas separadas para que se crucen sin tocarse, y los pasadores son largos para unirlas. Todas las longitudes están inventadas, elegidas para que las dos manivelas puedan dar la vuelta entera. Brown muestra una distancia fija, y el control deslizante se añadió.",
  values: {},
  text: "Movimiento de biela de arrastre. El movimiento circular se transmite de una manivela a la otra."
});
