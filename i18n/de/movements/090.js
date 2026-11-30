M507.tr(90, {
  title: "Exzenter mit Kulisse",
  lede: "Eine runde Scheibe sitzt auf einer Welle, aber außerhalb ihrer Mitte. Das nennt man einen Exzenter. Er dreht sich in einem langen, flachen Rahmen, einer Kulisse, und schiebt sie von einer Seite zur anderen. Die Stangen an der Kulisse gleiten in geraden Führungen und neigen sich nie.",
  alt: "Eine runde Scheibe auf einer Welle, außermittig gesetzt, in einem hohen ovalen Rahmen. Aus jeder Seite des Rahmens ragt eine gerade Stange, die durch eine feste Führung gleitet.",
  parts: {
    disc: { name: "Exzenterscheibe", note: "Eine runde Scheibe, abseits ihrer Mitte auf der Welle befestigt. Der rote Zapfen markiert die Mitte der Scheibe. Achte darauf, wie er um die Welle kreist." },
    yoke: { name: "Kulisse", note: "Ein hoher Rahmen, dessen gerade Innenseiten die Scheibe gerade berühren. Die Scheibe kann darin auf und ab gleiten, aber sie schiebt die Kulisse nach links und rechts." },
    rods: { name: "Stangen", note: "Auf jeder Seite an der Kulisse befestigt. Sie gleiten durch feste Führungen, bewegen sich also auf einer geraden Linie." }
  },
  controls: { e: { label: "Versatz der Scheibe", options: { "14": "Klein", "28": "Wie gezeichnet", "38": "Groß" } } },
  readouts: { x: "Weg der Stange" },
  how: [
    "Die Welle dreht sich, und die Scheibe dreht sich mit. Die Scheibe sitzt nicht mittig auf der Welle, ihre Mitte schwingt also auf einem kleinen Kreis herum. Achte auf den roten Zapfen.",
    "Die Innenseiten der Kulisse sind gerade und aufrecht. Wenn sich die Mitte der Scheibe nach oben oder unten bewegt, gleitet die Scheibe einfach an ihnen entlang. Wenn sie sich nach links oder rechts bewegt, schiebt sie die Kulisse mit. Die Kulisse und ihre Stangen gehen also nur nach links und rechts, und die Stangen neigen sich nie.",
    "Die Stangen legen einen doppelt so weiten Weg zurück, wie die Mitte der Scheibe von der Welle entfernt ist. Probiere Klein aus, dann Groß, und sieh zu, wie sich der Weg ändert."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Führungen für die Stangen, das Lager hinter der Welle, der Sockel und die Größen sind erfunden. Die Kulisse ist hoch genug für den größten Versatz gemacht. Die anderen Versätze wurden zum Vergleichen hinzugefügt.",
  text: "Eine Abwandlung des Vorigen; eine verlängerte Kulisse ist an die Stelle des kreisförmigen Rings gesetzt, um jede Schwingbewegung der Stange zu vermeiden, die in festen Führungen arbeitet."
});
