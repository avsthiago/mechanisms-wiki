M507.tr(111, {
  title: "Tornillo diferencial",
  lede: "Un tornillo hueco gira en una tuerca fija. Un tornillo más delgado, de rosca más fina, está dentro y no puede girar. El bloque del extremo inferior del tornillo delgado baja a hurtadillas un pasito diminuto por cada vuelta de la manivela. Esto da un movimiento muy fino y muy fuerte, como en un micrómetro.",
  alt: "Un tornillo grueso vertical con una manivela en cruz arriba gira en una tuerca fija. Un tornillo más delgado, de rosca más fina, sale de su extremo inferior y lleva un bloque rojo, sujeto junto a un poste vertical.",
  parts: {
    handle: { name: "Manivela", note: "Una barra en cruz con pomos, fijada al tornillo hueco. Gírala y el tornillo hueco gira con ella." },
    outer: { name: "Tornillo hueco", note: "Un tornillo grueso con un agujero por el centro. Su rosca exterior corre en la tuerca fija, así que baja al girar. El tornillo más delgado está dentro." },
    inner: { name: "Tornillo interior", note: "Un tornillo más delgado dentro del hueco. No puede girar, así que el tornillo hueco tira de él, pero también retrocede un poco a través de él." },
    die: { name: "Matriz", note: "El bloque del extremo del tornillo interior. Se desliza por un poste vertical para no poder girar. Fíjate en lo poco que se mueve." }
  },
  controls: { inner: { label: "Rosca interior", options: { "11": "Casi igual", "10": "Parecida", "8": "Distinta", "6": "Muy distinta" } } },
  readouts: { t: "Manivela", o: "Tornillo hueco", d: "Matriz" },
  how: [
    "Gira la manivela. El tornillo hueco gira en la tuerca fija y baja, un paso de su rosca por cada vuelta. El tornillo delgado de dentro no puede girar, así que baja con él.",
    "Pero el tornillo delgado está roscado en el hueco. Al girar el tornillo hueco, el delgado es enroscado hacia atrás a través de él, un paso de su propia rosca más fina por cada vuelta. La matriz baja el paso grande, y luego sube el paso pequeño. Lo que queda es la diferencia, que es diminuta.",
    "Un movimiento diminuto por una vuelta entera de la manivela significa que la manivela puede empujar con muchísima fuerza. Prueba Casi igual, luego Muy distinta. Fíjate en la matriz y en su lectura."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La tuerca y su poste, la base, la guía de la matriz, la manivela, las medidas y los espaciados de las roscas son inventados. Las dos roscas van en el mismo sentido, porque eso es lo que hace que el movimiento sea la diferencia de los dos pasos. La manivela gira en un sentido y vuelve para que el recorrido se quede dentro de la imagen. La rosca interior del tornillo hueco se omite, y la parte del tornillo delgado que está dentro del hueco se oculta. Las cuatro roscas interiores se añadieron para comparar.",
  values: { " turns": " vueltas" },
  text: "Tornillo micrométrico. Con este dispositivo se puede obtener una gran fuerza. Las roscas son de distinto paso y van en sentidos distintos; en consecuencia, una matriz o tuerca ajustada al tornillo interior, más pequeño, recorrería por cada revolución del tornillo hueco exterior en una tuerca solo la longitud de la diferencia entre los pasos."
});
