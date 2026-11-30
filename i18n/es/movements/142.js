M507.tr(142, {
  title: "Cambio del recorrido de una barra guía",
  lede: "Un disco grande lleva un engranaje alrededor de un engranaje pequeño fijo, llamado piñón. El engranaje gira sobre sí mismo mientras viaja, así que un pasador de manivela que lleva se acerca al centro y luego se aleja. Una biela une el pasador a una barra que se desliza hacia arriba y hacia abajo, y el recorrido de la barra crece y se acorta. Las máquinas de seda usan esto para colocar el hilo de forma pareja en una bobina.",
  alt: "Un disco redondo grande con un engranaje pequeño fijo en su centro. Un engranaje mayor está bajo en el disco y engrana con el pequeño. Una manivela plana con un pasador redondo está atornillada al engranaje grande. Una biela va desde el pasador recta hacia abajo hasta una barra que se desliza por un bloque.",
  parts: {
    disc: { name: "Disco", note: "El disco grande, que gira con la manivela de su parte de atrás. Gira sobre un eje fijo y lleva con él al engranaje grande. La franja oscura muestra cuánto ha girado." },
    gear: { name: "Engranaje", note: "Un engranaje que gira libremente sobre un perno del disco. Cuando el disco lo lleva alrededor, sus dientes ruedan alrededor del piñón pequeño y lo hacen girar." },
    pinion: { name: "Piñón fijo", note: "Un engranaje pequeño, llamado piñón, que nunca gira, porque está fijo al eje. El engranaje grande tiene que rodar a su alrededor." },
    crank: { name: "Manivela y pasador", note: "Una placa corta atornillada al engranaje grande. Su pasador da vueltas con el engranaje. Fíjate en lo lejos que está el pasador del centro del disco." },
    rod: { name: "Biela y barra guía", note: "La biela une el pasador de la manivela con la barra guía. La barra solo puede deslizarse hacia arriba y hacia abajo por el bloque, así que copia el movimiento de subida y bajada del pasador." }
  },
  controls: { size: { label: "Tamaño del engranaje", options: { "12": "Pequeño", "16": "Mediano", "20": "Grande" } } },
  readouts: { disc: "Disco", gear: "Engranaje", stroke: "Recorrido" },
  how: [
    "Gira el disco y el engranaje grande es llevado alrededor del piñón pequeño. El piñón no puede girar, así que los dientes del engranaje grande ruedan alrededor de él. Eso hace que el engranaje grande también gire sobre su propio perno.",
    "El pasador de la manivela está en el engranaje grande. Cuando el giro acerca el pasador al centro del disco, la barra solo se mueve un trecho corto hacia arriba y hacia abajo. Cuando el giro lleva el pasador lejos del centro, la barra se mueve mucho. El recorrido cambia un poco en cada vuelta del disco.",
    "Prueba el engranaje pequeño, luego el grande. Fíjate en la lectura del recorrido. Un engranaje pequeño gira más rápido al dar la vuelta, así que el recorrido cambia más deprisa."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown no muestra armazón. La placa de atrás, la base, el eje, el mango, el bloque guía, las longitudes de la biela y de la barra, el perno y las cabezas de los tornillos, los tamaños y el número de dientes son inventados. Se quitó el anillo de puntos del disco del dibujo. La elección del tamaño del engranaje se añadió para mostrar qué cambia.",
  text: "Movimiento usado para variar la longitud de la barra guía de recorrido que, en la maquinaria de seda, guía la seda hacia las bobinas o carretes. El engranaje recto, que gira libremente sobre su centro, es llevado alrededor por el disco circular mayor, que gira sobre un perno central fijo, el cual tiene un piñón fijo en su extremo. Sobre el engranaje recto está atornillada una pequeña manivela, a la que está articulada una biela unida a la barra guía de recorrido. Al girar el disco, el engranaje recto es obligado a girar en parte sobre su centro por medio del piñón fijo, y en consecuencia acerca la manivela al centro del disco. Si se continuara la rotación del disco, el engranaje recto daría una revolución completa. Durante media revolución el recorrido se habría acortado una cierta cantidad en cada revolución del disco, según el tamaño del engranaje recto; y durante la otra mitad se habría alargado gradualmente en la misma proporción."
});
