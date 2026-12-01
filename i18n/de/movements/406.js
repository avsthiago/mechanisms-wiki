M507.tr(406, {
  title: "Parabeln zeichnen",
  lede: "Ein Lineal, ein Winkel und ein Stück Schnur zeichnen eine Parabel, die Bahn eines geworfenen Balls. Der Bleistift ist immer genau so weit von einem Stift entfernt wie vom Lineal. Hohlspiegel und Brückenbögen haben diese Form.",
  alt: "Ein langes Lineal liegt oben quer über einem Blatt Papier. Ein Winkel hängt daran, sein Anschlag liegt am Lineal an, und sein langes Blatt zeigt auf dem Blatt nach unten. Neben dem Blatt steckt ein Stift im Papier. Eine Schnur läuft vom unteren Ende des Winkelblatts an seiner Kante nach oben zu einem Bleistift und vom Bleistift zum Stift. Der Bleistift zeichnet eine bogenförmige Kurve um den Stift.",
  parts: {
    edge: { name: "Lineal", note: "Liegt fest auf dem Papier. Seine untere Kante ist die Leitlinie der Kurve." },
    square: { name: "Winkel", note: "Sein Anschlag gleitet am Lineal entlang, sein Blatt zeigt also immer gerade nach unten. Er wird umgedreht, um die andere Hälfte zu zeichnen." },
    string: { name: "Schnur", note: "Am unteren Ende des Winkelblatts und am Stift festgebunden. Sie ist genau so lang wie das Blatt." },
    pin: { name: "Stift", note: "Steckt im Papier am Brennpunkt der Kurve." },
    pencil: { name: "Bleistift", note: "Hält die Schnur straff am Winkelblatt. Achte darauf, wie die beiden Abstände in den Anzeigen gleich bleiben." }
  },
  controls: { f: { label: "Stift zum Lineal", options: { "25": "Nah", "40": "Mittel", "60": "Weit" } } },
  readouts: { p: "Zum Stift", e: "Zum Lineal" },
  speed: { label: "Geschwindigkeit", unit: " Runden/min" },
  how: [
    "Der Winkel gleitet am Lineal entlang, sein Blatt zeigt nach unten. Die Schnur läuft vom Ende des Blatts an seiner Kante nach oben zum Bleistift und dann hinüber zum Stift. Der Bleistift hält die Schnur straff am Blatt und zeichnet eine Hälfte der Kurve. Dann wird der Winkel für die andere Hälfte umgedreht.",
    "Die Schnur ist genau so lang wie das Blatt. Der Teil am Blatt und der Teil zum Stift ergeben immer zusammen diese Länge. Der Bleistift ist also immer genau so weit vom Stift entfernt wie vom Lineal, und das macht die Kurve zu einer Parabel.",
    "Probiere den Stift nah am Lineal aus, dann weit davon entfernt. Ein naher Stift ergibt eine schmale, spitze Kurve und ein ferner eine breite, flache."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Das Papier, die Größen und die Form des Winkelanschlags sind erfunden. Der Stift ist ein Stift mit flachem Kopf, so niedrig, dass das Blatt darüber hinweggehen kann. Der Winkel wird oben an der Kurve abgehoben und umgedreht, um die zweite Hälfte zu zeichnen.",
  text: "Mechanisches Mittel zum Zeichnen von Parabeln, wenn Grundlinie, Höhe, Brennpunkt und Leitlinie gegeben sind. Lege das Lineal mit der nahen Seite auf die Leitlinie und den Winkel mit seinem Anschlag dagegen, so dass das Blatt der Achse parallel ist, und verfahre mit dem Bleistift in der Fadenschlinge wie im Vorhergehenden."
});
