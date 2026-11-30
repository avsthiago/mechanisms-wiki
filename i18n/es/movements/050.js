M507.tr(50, {
  title: "Junta universal doble",
  lede: "Dos juntas universales con un eslabón corto entre ellas llevan el giro a través de dos codos. Una sola junta hace que el segundo eje se acelere y se frene en cada vuelta. La segunda junta lo deshace, así que el último eje gira tan parejo como el primero.",
  alt: "Dos ejes bajan inclinados hacia la izquierda y hacia la derecha, como un tejado. Cada uno se ensancha en una horquilla de pletina ancha y plana, abierta por el extremo lejano. Entre ellos hay un eslabón plano con forma de gafas, con sus dos anillos abiertos hacia los ejes. Una cruz plana y pesada con cuatro extremos anchos está unida con pasadores dentro de cada junta, en las puntas de una horquilla de eje y de un anillo del eslabón. Cada eje termina en un pequeño cojinete sobre un poste y lleva un puntero rojo.",
  parts: {
    drive: { name: "Eje motriz", note: "Gira a velocidad constante. Su horquilla está unida con pasadores a dos extremos de la primera cruz. Fíjate en su puntero rojo." },
    driven: { name: "Eje conducido", note: "Su horquilla está unida con pasadores a dos extremos de la segunda cruz. Fíjate en su puntero rojo y compáralo con el del eje motriz." },
    link: { name: "Eslabón intermedio", note: "Dos horquillas de pletina plana hechas de una sola pieza, como unas gafas con los lados exteriores abiertos. Se acelera y se frena dos veces en cada vuelta." },
    cross: { name: "Cruces", note: "Cada cruz es una pieza plana con cuatro extremos anchos. Dos extremos están unidos con pasadores al eslabón y dos a la horquilla de un eje." }
  },
  controls: {
    bend: { label: "Curva en cada junta", presets: { 0: "Recto", 20: "Un poco curvo", 40: "Como en el dibujo" } },
    twist: { label: "Horquillas del eslabón intermedio", options: { line: "Alineadas", quarter: "Giradas un cuarto" } }
  },
  readouts: { in: "Motriz", mid: "Intermedio", out: "Conducido" },
  how: [
    "El eje de la izquierda hace girar el eslabón intermedio a través de la primera cruz. El eslabón hace girar el eje de la derecha a través de la segunda cruz. Cada horquilla puede balancearse sobre su par de pasadores, así que la línea de ejes puede doblarse en las dos juntas.",
    "Una junta doblada no pasa el giro de forma pareja. Fíjate en el indicador Intermedio. El eslabón va más rápido que el eje motriz dos veces en cada vuelta, y más lento otras dos. Pero la segunda junta está doblada igual y hace lo mismo al revés. Cada vez que el eslabón se acelera, la segunda junta frena el giro otra vez en la misma medida. Así el eje conducido gira parejo.",
    "Esto solo funciona si las dos horquillas del eslabón están planas y alineadas entre sí. Prueba Giradas un cuarto y fíjate en el indicador Conducido. Ahora la segunda junta suma al vaivén en vez de quitarlo. Luego prueba Recto y Como en el dibujo con las horquillas alineadas."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown solo muestra los dos extremos de eje, el eslabón intermedio y las dos cruces. Las pletinas planas con un pasador en cada extremo, que cruzan el frente de su dibujo, se interpretan aquí como brazos de las cruces vistos de frente. Los cojinetes, los postes y la base, los punteros rojos y todos los tamaños son inventados. El control de curva y la opción de girar un cuarto una horquilla del eslabón se añadieron para mostrar por qué las horquillas se hacen alineadas.",
  values: {},
  text: "Dos clases de juntas universales."
});
