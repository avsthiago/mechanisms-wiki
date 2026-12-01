M507.tr(147, {
  title: "Regulador de aletas",
  lede: "Un brazo que gira lleva dos aletas grandes y planas. Cuanto más rápido va, más fuerte empuja el aire contra ellas, y más se retrasa y sube el brazo. Eso levanta una palanca que corta el vapor, así que la máquina mantiene una velocidad constante.",
  alt: "Una cruceta horizontal con dos aletas planas y altas en sus extremos gira sobre un husillo vertical. Una bola redonda y pesada está encima, con un anillo sobre ella. Dos rodillos pequeños bajo los brazos descansan en escalones inclinados de una placa redonda fija al husillo. Una palanca larga desde la parte de arriba de la bola termina en un poste a la derecha, con una varilla corta colgando de ella.",
  parts: {
    drive: { name: "Eje motor y planos inclinados", note: "La máquina hace girar este eje vertical, llamado husillo. Una placa redonda sobre él tiene dos escalones inclinados, llamados planos inclinados, que empujan la cruceta para que gire." },
    cross: { name: "Cruceta y bola", note: "Está suelta sobre el husillo. Sus rodillos descansan en los planos inclinados. Es pesada, así que vuelve a bajar cuando la velocidad cae." },
    fans: { name: "Aletas", note: "Tablas planas en los extremos de los brazos. El aire empuja contra ellas. Fíjate en cómo se quedan atrás respecto al husillo cuando acelera." },
    out: { name: "Palanca y varilla", note: "Un collar encima de la bola levanta un extremo de la palanca. La varilla de la palanca va a la válvula de vapor de la máquina." }
  },
  controls: { weight: { label: "Peso de la cruceta", options: { light: "Ligera", drawn: "Media", heavy: "Pesada" } } },
  speed: { label: "Velocidad de la máquina" },
  readouts: { lag: "Retraso de las aletas", lift: "Cruceta arriba" },
  how: [
    "La máquina hace girar el husillo. Una placa redonda del husillo tiene dos escalones inclinados. La cruceta está suelta sobre el husillo, y dos rodillos bajo sus brazos descansan en las pendientes. Así las pendientes empujan la cruceta para que gire. Dos aletas grandes y planas están fijas a sus brazos.",
    "El aire empuja contra las aletas, y cuanto más rápido van, más fuerte empuja. A poca velocidad el empuje es pequeño, y el peso mantiene los rodillos en la parte de abajo de las pendientes. A más velocidad las aletas se quedan atrás respecto al husillo, y los rodillos suben. Eso levanta la cruceta y la bola. La palanca tira entonces de la varilla hacia arriba, lo que cierra un poco la válvula de vapor. Cuando la máquina frena, el peso la hace bajar otra vez y la válvula se abre.",
    "Mueve el control de velocidad de lento a rápido y fíjate en el retraso y la subida. Luego prueba una cruceta pesada. Necesita una velocidad más alta antes de empezar a subir."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown dibuja los rodillos sobre planos inclinados curvos bajo los brazos. Aquí los planos inclinados son dos escalones en pendiente sobre una placa redonda del husillo. La base, la placa larga del suelo, el poste y el pivote de la palanca, la varilla colgante, los tamaños y la fuerza del empuje del aire son inventados. La cruceta sube suavemente cuando sube la velocidad. Las opciones de peso se añadieron para comparar.",
  text: "Regulador de máquina de vapor. El funcionamiento es el siguiente:— Al arrancar la máquina el husillo gira y lleva consigo la cruceta a la que están unidas las aletas, y en la que también están montados dos rodillos de fricción que se apoyan en dos planos inclinados circulares unidos firmemente al eje central, estando la cruceta suelta sobre el eje. La cruceta se hace pesada, o tiene una bola u otro peso unido, y es movida por los planos inclinados circulares. A medida que aumenta la velocidad del eje central, la resistencia del aire a las alas tiende a retardar la rotación de la cruceta; los rodillos de fricción suben por tanto por los planos inclinados y levantan la cruceta, a cuya parte de arriba está conectada una palanca que actúa sobre la válvula reguladora de la máquina."
});
