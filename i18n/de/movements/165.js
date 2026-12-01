M507.tr(165, {
  title: "Wellenrad und Stange",
  lede: "Ein Rad mit welligem unterem Rand dreht sich auf einer senkrechten Welle. Eine kleine Rolle läuft unter diesem Rand und hebt und senkt eine senkrechte Stange. Eine Drehbewegung wird zu einer geraden Auf-und-ab-Bewegung, und eine gegliederte Stange folgt ihr.",
  alt: "Ein breites, trommelförmiges Rad hängt an einer senkrechten Welle, sein unterer Rand ist in runden Wellen geschnitten. Eine kleine Rolle ruht unter dem Rand, darunter eine senkrechte Stange. Eine Stange aus zwei Gliedern läuft von der Rolle zu einem Pfosten links.",
  parts: {
    wheel: { name: "Wellenrad", note: "Eine Trommel auf einer senkrechten Welle. Der untere Rand ist in Wellen geschnitten, also liegt er an manchen Stellen tiefer und an anderen höher." },
    bar: { name: "Rolle und Stange", note: "Die Rolle wird von einer Feder gegen den welligen Rand gedrückt. Die senkrechte Stange darunter gleitet in einer Führung, also kann sie sich nur auf und ab bewegen." },
    rod: { name: "Gegliederte Stange", note: "Zwei Laschen, in der Mitte verbunden. Ein Ende ist am Pfosten befestigt, das andere an der Rolle angestiftet. Sie schwingt, wenn sich die Stange bewegt." },
    mark: { name: "Markierungsring", note: "Ein Ring an der Stange. Achte auf ihn: Er geht bei jeder Welle, die an der Rolle vorbeiläuft, einmal nach unten und wieder nach oben." }
  },
  controls: { waves: { label: "Wellen am Rad", options: { 4: "Wenige", 8: "Wie gezeichnet", 12: "Viele" } } },
  readouts: { trav: "Weg der Stange", vel: "Tempo der Stange" },
  how: [
    "Das Rad dreht sich, und die Rolle bleibt an einer Stelle unter seinem Rand. Wo der Rand tief einsinkt, drückt er die Rolle nach unten, und die Stange geht mit. Wo der Rand hoch ist, drückt die Feder die Rolle wieder nach oben gegen ihn.",
    "Die Stange kann in ihrer Führung nur auf und ab gleiten, also geht die Rolle gerade nach oben und unten. Die gegliederte Stange ist an der Rolle angestiftet. Sie knickt am mittleren Gelenk ein wenig ein und streckt sich wieder und schwingt um den Pfosten. Sie bewegt die Stange nicht. Sie folgt ihr nur.",
    "Zähl die Täler, die in einer Umdrehung an der Rolle vorbeikommen: So oft geht die Stange nach unten und wieder nach oben. Probiere „Wenige“, „Wie gezeichnet“ und „Viele“ aus und achte auf die Anzeige für das Tempo der Stange."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Maße, die Form der Wellen, die Feder, die die Rolle oben hält, die Führung, das Lager oben an der Welle, der Pfosten, die Rückplatte und der Sockel sind erfunden. Brown sagt nicht, was die Rolle nach oben drückt, also wurde eine Feder ergänzt. Die Höhe der Stange wird genau daraus berechnet, wo die runde Rolle den welligen Rand berührt. Die Auswahl „Wenige“ und „Viele“ wurde zum Vergleich ergänzt.",
  values: {},
  text: "Kreisbewegung wird in geradlinige Bewegung umgewandelt. Das Wellenrad oder die Kurvenscheibe auf der senkrechten Welle überträgt über die schwingende Stange eine geradlinige Bewegung auf die senkrechte Stange."
});
