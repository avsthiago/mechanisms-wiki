M507.tr(148, {
  title: "Engranajes que balancean una manivela",
  lede: "Un engranaje pequeño hace girar un engranaje grande con radios. Un pasador del engranaje grande empuja un eslabón, y el eslabón balancea un brazo largo de un lado a otro. Los engranajes solo dan vueltas y vueltas, pero el brazo se balancea hacia delante y hacia atrás. Un balanceo así es útil donde una palanca tiene que subir y bajar.",
  alt: "Un engranaje pequeño a la izquierda engrana con el borde de un engranaje grande con radios. Un pasador cerca del centro del engranaje grande sujeta un eslabón corto. El eslabón une un brazo largo que llega hasta un poste a la derecha, donde pivota.",
  parts: {
    drive: { name: "Engranaje motor", note: "Lo hacen girar desde fuera. Sus dientes empujan los dientes del engranaje grande. Fíjate en la franja roja para ver cómo gira." },
    driven: { name: "Engranaje movido", note: "Gira despacio hacia el otro lado. Un pasador de su cara da vueltas en círculo y lleva el eslabón con él." },
    link: { name: "Pasador de manivela y eslabón", note: "El pasador está fijo al engranaje grande. El eslabón corto lo une con el extremo del brazo largo." },
    rocker: { name: "Brazo oscilante", note: "El brazo largo. Un extremo gira sobre un poste a la derecha. No puede dar vueltas, así que oscila hacia arriba y hacia abajo." }
  },
  controls: { pin: { label: "Lugar del pasador de manivela", options: { "36": "Cerca del centro", "52": "En el medio", "68": "Cerca del borde" } } },
  readouts: { in: "Engranaje motor", out: "Engranaje movido", arm: "Giro del brazo" },
  how: [
    "El engranaje pequeño hace girar el engranaje grande. El pasador del engranaje grande da vueltas en círculo y empuja el eslabón. El eslabón empuja el extremo del brazo largo. El brazo está sujeto por un extremo, así que oscila hacia arriba y hacia abajo.",
    "El engranaje grande da vueltas una y otra vez, siempre hacia el mismo lado. El brazo nunca da vueltas. Oscila hacia arriba, luego hacia abajo, y otra vez hacia arriba, una vez por cada vuelta del engranaje grande. El brazo se mueve más rápido en el medio de cada oscilación y se detiene un instante arriba y abajo.",
    "Prueba los tres lugares para el pasador. Fíjate en cuánto oscila el brazo, y lee el giro en el recuadro de arriba."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La placa detrás de los engranajes, la base, el poste del brazo, el número de dientes y el grosor de cada pieza son inventados. Brown dibuja una ranura ovalada en el engranaje grande y su eslabón es más corto. Se quitó la ranura, y el eslabón se hizo un poco más largo para que el engranaje grande pueda dar la vuelta entera. La elección del lugar del pasador se añadió para mostrar qué cambia.",
  text: "El movimiento circular continuo de los engranajes rectos produce un movimiento circular alternativo de la manivela unida al engranaje mayor."
});
