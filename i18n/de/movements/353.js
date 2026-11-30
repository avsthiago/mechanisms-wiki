M507.tr(353, {
  title: "Schwanzhammer als einarmiger Hebel",
  lede: "Ein Rad mit spitzen Daumen dreht sich neben dem kurzen Ende eines langen Hebels. Jeder Daumen drückt das kurze Ende nach unten, sodass der schwere Hammerkopf am anderen Ende hochschwingt. Wenn der Daumen abrutscht, fällt der Kopf auf den Amboss.",
  alt: "Ein langer Holzarm ruht in der Mitte auf einem Drehpunkt. Ein schwerer Block sitzt an seinem linken Ende über einem Amboss. Sein kurzes rechtes Ende berührt ein Rad mit vier spitzen Daumen, das auf einem Pfosten steht.",
  parts: {
    wheel: { name: "Daumenrad", note: "Ein Rad mit spitzen Daumen rund um seinen Rand. Es dreht sich die ganze Zeit. Jeder Daumen drückt das kurze Ende des Arms nach unten." },
    helve: { name: "Schwingarm", note: "Der lange Arm, Hammerstiel genannt. Der Drehpunkt liegt zwischen seinen beiden Enden, deshalb hebt das Herunterdrücken des einen Endes das andere." },
    head: { name: "Hammerkopf", note: "Der schwere Block am langen Ende. Achte darauf, wie er langsam steigt und schnell fällt." },
    pivot: { name: "Drehpunkt", note: "Der Stift, auf dem der Arm schwingt. Er bleibt still." },
    anvil: { name: "Amboss", note: "Der Block, auf den der Kopf schlägt. Er bewegt sich nicht." }
  },
  controls: { n: { label: "Daumen am Rad", options: { 2: "2 Daumen", 4: "4 Daumen", 6: "6 Daumen" } } },
  readouts: { h: "Kopf gehoben", b: "Schläge" },
  speed: { label: "Tempo" },
  how: [
    "Das Rad dreht sich. Ein Daumen trifft das kurze Ende des Arms und drückt es nach unten. Weil der Drehpunkt zwischen den Enden liegt, geht das lange Ende mit dem schweren Kopf nach oben.",
    "Der Daumen reicht nur ein Stück weit. Wenn seine Spitze am Ende des Arms vorbeigleitet, hält nichts den Arm mehr oben. Der Kopf fällt durch sein eigenes Gewicht und schlägt auf den Amboss. Einen Augenblick später kommt der nächste Daumen.",
    "Das lange Ende bewegt sich viel weiter als das kurze. Ein kleiner Druck auf das kurze Ende gibt einen großen Ausschlag des Kopfes. Probiere 2 Daumen aus, dann 6, und zähle die Schläge bei jeder Umdrehung des Rades."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Pfosten, die den Drehpunkt und das Rad halten, der Sockel, die Form des Ambosses und alle Maße sind erfunden. Die Daumen sind als einfache Spitzen gezeichnet. Der Kopf fällt nur durch sein eigenes Gewicht und springt ein wenig auf dem Amboss. Die Wahl von 2 oder 6 Daumen wurde zum Vergleich hinzugefügt.",
  text: "Eine Abwandlung des Schwanz- oder Aufwerfhammers, wie in 74 gezeigt. Hier ist der Hammerstiel ein Hebel erster Ordnung. In 74 ist er ein Hebel dritter Ordnung."
});
