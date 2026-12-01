M507.tr(219, {
  title: "Exzentrisches Kronenrad mit Ritzel",
  lede: "Ein langes Zahnrad, das Ritzel, dreht ein Kronenrad, ein Rad mit Zähnen, die rund um den Rand nach oben stehen. Das Rad sitzt außermittig auf seiner Welle. So trifft das Ritzel seinen Rand mal nahe an der Welle und mal weit draußen, und das Rad wird in jeder Umdrehung schneller und langsamer.",
  alt: "Ein flacher Ring mit Zähnen, die rund um seinen Rand nach oben stehen, gehalten von drei Armen auf einer aufrechten Welle, die weit neben der Mitte des Rings liegt. Ein langes geriffeltes Ritzel auf einer waagerechten Welle liegt quer über dem Rand. Seine äußere Welle läuft in zwei Lagern auf Pfosten. Ein Zahn des Rings ist rot.",
  parts: {
    drive: { name: "Langes Ritzel", note: "Ein kleines Zahnrad mit sehr langen Zähnen. Es dreht sich gleichmäßig. Der Rand des Rades kann es an jeder Stelle seiner Länge treffen. Der rote Streifen an seinem Ende zeigt, dass es sich dreht." },
    driven: { name: "Kronenrad", note: "Ein Ring, dessen Zähne von der Oberseite aufstehen. Achte auf den roten Zahn: Nahe der Welle bewegt er sich schnell, weit von ihr langsam." },
    arms: { name: "Arme und Welle", note: "Drei Arme halten den Ring auf der aufrechten Welle. Die Welle sitzt nicht in der Mitte des Rings, darum schwingt der Ring um sie herum." }
  },
  controls: { off: { label: "Radmitte", options: { far: "Weit neben der Welle", near: "Ein wenig daneben", on: "Auf der Welle" } } },
  readouts: { out: "Kronenrad", reach: "Von der Welle" },
  speed: { label: "Ritzeldrehzahl" },
  how: [
    "Das Ritzel dreht sich gleichmäßig. Jeder seiner Zähne schiebt einen Zahn des Rings an sich vorbei. Der Ring sitzt weit außermittig auf seiner Welle, also schwingt der ganze Ring um die Welle.",
    "Achte darauf, wo der Rand das Ritzel kreuzt. Mal ist er nahe der Welle, mal weit weg. Nahe der Welle wirkt der Schub des Ritzels auf einen kurzen Arm, darum dreht sich das Rad schnell. Weit draußen muss derselbe Schub den Rand auf einem viel größeren Kreis herumtragen, darum dreht sich das Rad langsam. Das Ritzel ist lang, damit seine Zähne den Rand überall erreichen.",
    "Schau gleichzeitig auf die Anzeigen Von der Welle und Kronenrad. Wähle dann Auf der Welle. Jetzt kreuzt der Rand das Ritzel immer an derselben Stelle, und die Drehzahl bleibt die ganze Umdrehung gleich."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Browns Ritzel ist lang und geriffelt, darum ist es hier ein Ritzel mit Zähnen über seine ganze Länge, und der Rand gleitet daran entlang, wenn das Rad schwingt. Seine Zähne treffen die Zähne des Rings leicht schräg, wenn der Rand weit von der Mitte des Ritzels entfernt ist. Ein echtes Rad bräuchte dafür besonders geformte Zähne. Die Lager, die Pfosten, der Sockel, das Fußlager unter der Welle, die Form der Arme, die Größen und die Zähnezahl sind erfunden. Die beiden anderen Radstellungen wurden zum Vergleich hinzugefügt.",
  values: {},
  text: "Veränderliche Drehbewegung durch Kronenrad und Ritzel. Das Kronenrad sitzt außermittig zur Welle, darum ändert sich der Wirkradius."
});
