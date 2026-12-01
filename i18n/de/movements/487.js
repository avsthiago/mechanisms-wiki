M507.tr(487, {
  title: "Schaufelrad",
  lede: "Ein großes Rad an der Seite eines Boots, mit flachen Brettern rundherum. Beim Drehen drücken die untersten Bretter das Wasser nach hinten. Das Wasser drückt auf die Bretter zurück, und das treibt das Boot nach vorn.",
  alt: "Ein Speichenrad mit zwei Kränzen und acht flachen Brettern außen herum, von vorn gesehen. Die untersten Bretter tauchen ins Wasser. Blaue Punkte zeigen Wasser, das nach links gedrückt wird.",
  parts: {
    buckets: { name: "Bretter", note: "Flache Bretter, Schaufeln genannt, an den Enden der Speichen befestigt. Die im Wasser leisten die Schubarbeit." },
    wheel: { name: "Rad", note: "Nabe, Speichen und zwei Kränze. Es wird von der Maschine gedreht. Achte auf die rote Markierung am Kranz." },
    shaft: { name: "Welle", note: "Tritt seitlich aus dem Boot aus und trägt das Rad." }
  },
  controls: { boat: { label: "Boot", options: { free: "Frei beweglich", tied: "Festgemacht" } } },
  readouts: { v: "Boot", u: "Bretter" },
  how: [
    "Das Rad dreht sich in diesem Bild im Uhrzeigersinn. Nur die Bretter unten sind im Wasser, und sie bewegen sich nach links, zum Heck des Boots. Achte auf die Punkte: Die Bretter schieben das Wasser nach hinten.",
    "Schiebst du Wasser in die eine Richtung, drückt es das Rad in die andere, wie wenn du dich von einer Wand abstößt. Also fährt das Boot nach vorn, nach rechts. Das Wasser vor dem Rad scheint vorbeizuströmen, weil sich das Boot durch es hindurchbewegt.",
    "Probiere aus, das Boot festzumachen. Jetzt kann es sich nicht bewegen, also treffen die Bretter mit voller Geschwindigkeit auf ruhiges Wasser und schleudern es kräftig zurück. Mach es wieder los. Das Boot wird schneller, bis der Schub der Bretter dem Widerstand des Wassers am Rumpf entspricht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Das Wasser, die Bootswand und die Tauchtiefe des Rads sind erfunden. Die Bootsgeschwindigkeit folgt einer einfachen Regel: Der Schub wächst damit, wie viel schneller sich die Bretter bewegen als das Boot.",
  values: {},
  text: "Gewöhnliches Schaufelrad zum Antrieb von Schiffen; die Umdrehung des Rades bewirkt, dass die Schaufeln rückwärts gegen das Wasser drücken und so die Vorwärtsbewegung des Schiffes erzeugen."
});
