M507.tr(145, {
  title: "Balancier, Kurbel und Schwungrad",
  lede: "Ein Balken wippt auf und ab und lässt über eine Kette von Stangen eine Kurbel und ein schweres Rad rundlaufen. Ein kurzer Hebel auf einem kleinen Pfosten hält das Gelenk in der Kette auf einer ruhigen Bahn. So wird eine Wippbewegung zu einer gleichmäßigen Drehung.",
  alt: "Ein großes vierspeichiges Schwungrad links mit einem kurzen Kurbelarm auf seiner Fläche. Eine lange Stange läuft vom Kurbelzapfen nach rechts und endet an einem Gelenk. Ein kurzer Hebel dreht sich auf einem kleinen Pfosten rechts von diesem Gelenk. Eine aufrechte Stange steigt vom Gelenk zum linken Ende eines flachen Balkens oben, der an seinem rechten Ende schwenkt.",
  parts: {
    wheel: { name: "Schwungrad und Kurbel", note: "Ein schweres vierspeichiges Rad mit einem kurzen Arm, der Kurbel, auf seiner Fläche. Das Gewicht des Rads hält es gleichmäßig in Gang." },
    beam: { name: "Balancier", note: "Ein flacher Arm, der auf einem Drehpunkt an seinem rechten Ende auf und ab wippt. Sein linkes Ende zieht und schiebt die aufrechte Stange." },
    rods: { name: "Stangen", note: "Zwei dünne Stangen. Eine hängt am Balken. Die andere verbindet den Kurbelzapfen mit demselben Gelenk unten." },
    lever: { name: "Hebel und Pfosten", note: "Ein kurzer Hebel, der sich auf einem kleinen Pfosten dreht. Sein freies Ende ist das Gelenk, wo sich die beiden Stangen treffen, darum kann dieses Gelenk nur auf einem kleinen Bogen schwingen." },
    joint: { name: "Gelenk", note: "Der Stift, wo sich der Hebel und beide Stangen treffen. Achte darauf, wie er auf seinem Bogen auf und ab schwingt." }
  },
  controls: { r: { label: "Kurbelarm", options: { "28": "Kurz", "38": "Mittel", "48": "Lang" } } },
  readouts: { b: "Neigung des Balkens", l: "Neigung des Hebels", w: "Rad" },
  how: [
    "Der Balken wippt. Sein linkes Ende bewegt eine dünne Stange auf und ab. Die Stange bewegt ein Gelenk, und eine lange Stange von diesem Gelenk zieht den Kurbelzapfen um die Welle des Rads.",
    "Das Gelenk wird auch von einem kurzen Hebel auf einem kleinen Pfosten gehalten. Der Hebel lässt das Gelenk auf einem kleinen Bogen schwingen, die lange Stange schiebt die Kurbel also immer in eine sinnvolle Richtung. Die Kurbel geht ganz herum, und das schwere Rad trägt sie über die schwierigen Stellen.",
    "Probiere einen kurzen Kurbelarm aus, dann den langen. Ein längerer Arm lässt das Gelenk höher schwingen und den Balken weiter wippen. Achte auf die Anzeigen für die Neigung."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeichnet den Hebel waagerecht. Hier ist er am Anfang ein wenig nach oben geneigt, damit die Stangen die Kurbel ganz herumdrehen können. Der Pfosten für den Hebel, der Pfosten für den Drehpunkt des Balkens, der Sockel, das Lager hinter dem Rad, die Welle, die Stifte und alle Maße sind erfunden. Die kürzeren Kurbelarme wurden zum Vergleich ergänzt.",
  text: "Die hin und her gehende Kreisbewegung des Balkens erzeugt eine stetige Drehbewegung von Kurbel und Schwungrad. Der kleine Ständer links, an dem ein Ende des Hebels befestigt ist, mit dem der Balken durch das Pleuel verbunden ist, hat eine waagerechte hin und her gehende geradlinige Bewegung."
});
