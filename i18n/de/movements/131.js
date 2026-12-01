M507.tr(131, {
  title: "Schlitzarm und Zahnsegment",
  lede: "Eine drehende Scheibe hat einen Stift, der in einem langen Schlitz gleitet. Der Schlitz ist in einen Arm geschnitten, der hin und her wippt. Der Arm trägt ein Stück eines Zahnrads, Segment genannt. Es schiebt eine gerade Stange mit Zähnen, Zahnstange genannt, von einer Seite zur anderen.",
  alt: "Eine runde Scheibe mit einem roten Stift nahe am Rand. Der Stift sitzt in einem langen Schlitz in einem Arm, der nach oben und rechts zeigt. Der Arm wippt auf einem Drehpunkt unter der Scheibe. Ein fächerförmiges Stück Zahnrad ist mit dem Arm verbunden und greift in eine Zahnstange, die unten quer auf einer runden Stange liegt.",
  parts: {
    disc: { name: "Scheibe", note: "Die runde Scheibe dreht sich gleichmäßig. Sie ist das einzige Teil, das angetrieben wird." },
    pin: { name: "Kurbelzapfen", note: "Der rote Stift an der Scheibe. Er gleitet beim Rundlaufen im Schlitz auf und ab. Achte darauf, wie er den Arm zu jeder Seite schiebt." },
    arm: { name: "Schlitzarm und Segment", note: "Der Arm und der Fächer aus Zähnen sind ein Stück. Sie wippen zusammen auf einem Drehpunkt." },
    rack: { name: "Zahnstange", note: "Die gerade Stange mit Zähnen, auf einer runden Stange, die durch zwei Blöcke gleitet. Sie bewegt sich hin und her. Achte auf das rote Band an der Stange." }
  },
  controls: { r: { label: "Abstand des Stifts von der Mitte", presets: { "25": "Nah", "40": "Mittel", "54": "Weit" } } },
  readouts: { d: "Scheibe", a: "Segment", x: "Zahnstange" },
  how: [
    "Die Scheibe dreht sich rundherum. Ihr roter Stift gleitet im Schlitz und schiebt den Arm nach links, dann nach rechts. Der Arm und das Segment wippen zusammen, und die Zähne des Segments schieben die Zähne der Zahnstange.",
    "Die Scheibe dreht sich ganz herum, aber der Arm schwingt nur hin und her. Die Zahnstange dreht sich also nicht. Sie gleitet in eine Richtung und dann zurück. Je weiter der Stift von der Mitte der Scheibe sitzt, desto weiter schwingt der Arm, und desto länger gleitet die Zahnstange.",
    "Probiere Nah aus, dann Weit. Achte auf das rote Band an der Stange und sieh, wie weit es jedes Mal wandert."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Rückplatte, der Sockel, der Drehstift, die zwei Blöcke, die die Stange halten, die Maße und die Zähnezahl sind erfunden. Die Fenster im Segment sind weggelassen. Die Wahl des Stiftabstands wurde ergänzt, um zu zeigen, was sie verändert.",
  text: "Wird die Scheibe gedreht, deren Kurbelzapfen im Schlitzarm läuft, so erhält die Zahnstange unten durch das Schwingen des Zahnsegments eine hin und her gehende geradlinige Bewegung."
});
