M507.tr(390, {
  title: "Palanca, dos correas y trinquetes",
  lede: "Una palanca balancea media rueda de un lado a otro. Dos correas redondas llevan el balanceo hacia abajo hasta dos poleas pequeñas. Con dos trinquetes, las dos carreras hacen girar un volante de inercia en el mismo sentido, así que el balanceo se convierte en un giro constante.",
  alt: "Una palanca horizontal sobre un pivote central, con media rueda colgada debajo. Dos correas redondas van desde la media rueda hasta dos poleas pequeñas en el eje de un gran volante con radios. Una correa va recta y la otra se cruza. Una pequeña rueda de trinquete dentada con una uña está delante de las poleas.",
  parts: {
    lever: { name: "Palanca y media rueda", note: "Se balancea sobre el pivote del medio de la palanca. Las correas están atadas a los extremos de la media rueda." },
    belts: { name: "Correas redondas", note: "La correa de delante va recta, así que su polea gira en el mismo sentido que la media rueda. La correa de atrás se cruza, así que su polea gira en sentido contrario." },
    pulleys: { name: "Poleas y uñas", note: "Dos poleas, sueltas en el eje, cada una con un pequeño gancho, llamado uña. Solo se balancean de un lado a otro." },
    shaft: { name: "Volante y trinquetes", note: "El volante de inercia y las dos ruedas de trinquete dentadas están fijos al eje. Fíjate en el radio rojo: siempre gira en el mismo sentido." }
  },
  controls: { fly: { label: "Volante", options: { heavy: "Pesado", light: "Ligero" } } },
  speed: { label: "Velocidad del balanceo", unit: " por min" },
  readouts: { lev: "Palanca", fw: "Volante", dr: "Empujando" },
  how: [
    "Empuja un extremo de la palanca hacia abajo y la media rueda se balancea. Las correas están atadas a sus extremos, así que un lado de cada correa se recoge y el otro se suelta. Las dos poleas giran, pero en sentidos opuestos, porque una correa está cruzada.",
    "Cada polea lleva una uña que descansa en una rueda de trinquete dentada fija al eje. Cuando su polea gira en sentido horario, la uña empuja un diente y hace girar el eje. Cuando gira hacia atrás, la uña solo resbala sobre los dientes. En cada carrera una de las dos poleas gira en sentido horario, así que el eje es empujado en los dos sentidos en que va la palanca.",
    "Entre empujones el volante mantiene el eje en marcha por sí solo. Prueba Pesado, luego Ligero, y mira la velocidad del volante. Uno ligero se frena entre carreras; uno pesado apenas lo nota."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La placa trasera, los pasadores del pivote, los tamaños y el número de dientes del trinquete se inventaron. El segundo trinquete y su uña están detrás de la polea de atrás, fuera de la vista desde delante. Las correas son aquí cordones redondos y no resbalan. El volante se frena un poco por el roce entre empujones.",
  values: { "front": "delante", "back": "atrás", "neither": "ninguna" },
  text: "Dispositivo para convertir el movimiento oscilante en giratorio. La pieza semicircular, A, está unida a una palanca que trabaja sobre un fulcro, a, y tiene unidos los extremos de dos correas, C y D, que rodean dos poleas, sueltas en el eje del volante, B. La correa C es abierta y la correa D cruzada. A las poleas están unidas uñas que engranan con dos ruedas de trinquete fijas al eje del volante. Una uña actúa sobre su rueda de trinquete cuando la pieza A gira en un sentido, y la otra cuando dicha pieza gira en el otro, y así se obtiene un movimiento giratorio continuo del eje."
});
