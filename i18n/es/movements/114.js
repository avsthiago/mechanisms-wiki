M507.tr(114, {
  title: "Piñón con dientes parciales y dos cremalleras",
  lede: "Un engranaje pequeño, llamado piñón, con dientes solo en una parte de su borde, da vueltas y vueltas. Empuja un armazón en un sentido, descansa un momento y luego lo empuja de vuelta. Un giro constante se convierte en empujar, descansar, tirar, descansar.",
  alt: "Un armazón ovalado en forma de anillo, con los extremos redondos, con una hilera de dientes a lo largo del tramo recto interior de su parte de arriba y otra en la de abajo. Dentro gira un engranaje pequeño, con dientes solo en una parte de su borde. Una barra sale de cada extremo del armazón y se desliza por un poste.",
  parts: {
    gear: { name: "Piñón con dientes parciales", note: "Un engranaje pequeño con dientes solo en una parte de su borde. Gira todo el tiempo. Fíjate en la franja roja para contar sus vueltas." },
    frame: { name: "Armazón con cremalleras", note: "Un armazón con una hilera de dientes a lo largo del interior de su borde de arriba y otra a lo largo de su borde de abajo. Cada hilera se llama cremallera." },
    rod: { name: "Barras de los extremos", note: "Dos barras fijadas a los extremos del armazón. Se deslizan por los postes y hacen que el armazón se mueva en línea recta." }
  },
  controls: { k: { label: "Dientes del piñón", options: { "5": "5 dientes", "6": "6 dientes", "7": "7 dientes" } } },
  readouts: { turns: "Piñón", pos: "Armazón" },
  how: [
    "El piñón gira siempre en el sentido de las agujas del reloj. Primero sus dientes encuentran la hilera de arriba. La parte de arriba de una rueda que gira en ese sentido se mueve hacia la derecha, así que el armazón es empujado a la derecha.",
    "Luego el último diente deja la hilera de arriba y el armazón se detiene. La parte lisa del borde pasa sin tocar nada. Media vuelta después el primer diente encuentra la hilera de abajo. La parte de abajo de la rueda se mueve hacia la izquierda, así que el armazón es empujado de vuelta a la izquierda. Luego descansa otra vez.",
    "Cada diente del piñón mueve el armazón un diente. Prueba 5 dientes, luego 7, y fíjate en cuánto recorre el armazón."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Los dientes cubren menos de la mitad del borde del piñón, para que una hilera lo suelte antes de llegar a la otra; si no, el armazón se atascaría. Los postes, la base, la placa de atrás, las barras de los extremos, las medidas y el número de dientes son inventados. La elección de 5, 6 o 7 dientes se añadió para comparar.",
  values: { " turns": " vueltas" },
  text: "Movimiento circular uniforme convertido en movimiento rectilíneo alternativo, mediante un piñón mutilado, que acciona alternativamente la cremallera de arriba y la de abajo."
});
