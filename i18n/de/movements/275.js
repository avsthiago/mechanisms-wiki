M507.tr(275, {
  title: "Schnecke und Zahnstange",
  lede: "Eine Schraube steht auf einer senkrechten Welle neben einer geraden Stange mit Zähnen, einer Zahnstange. Dreht sich die Schraube, schiebt ihr Gewinde die Zähne weiter, und die Zahnstange gleitet in ihrer Längsrichtung auf oder ab. Dreh die Schraube andersherum, und die Zahnstange kommt zurück.",
  alt: "Eine hohe, flache Stange mit Zähnen an der rechten Kante steht aufrecht. Daneben windet sich ein Schraubengewinde um eine senkrechte Welle, und sein Gewinde passt zwischen die Zähne der Stange.",
  parts: {
    worm: { name: "Schnecke", note: "Eine Schraube auf einer senkrechten Welle, Schnecke genannt. Sie dreht sich. Achte auf den roten Streifen an ihrer Welle." },
    rack: { name: "Zahnstange", note: "Eine hohe Stange mit Zähnen an einer Kante. Das Gewinde sitzt zwischen ihren Zähnen. Sie gleitet auf und ab, kann sich aber nicht drehen. Achte auf die rote Markierung daran." }
  },
  controls: { starts: { label: "Schnecke", options: { "1": "Ein Gang", "2": "Zwei Gänge" } } },
  readouts: { t: "Schnecke", x: "Zahnstange" },
  speed: { label: "Drehgeschwindigkeit", unit: " pro Minute" },
  how: [
    "Die Schraube dreht sich auf ihrer Welle. Das Gewinde windet sich um sie wie das Gewinde einer Schraube. Es sitzt in einer Lücke zwischen zwei Zähnen der Zahnstange. Dreht sich die Schraube, wandert das Gewinde an der Welle entlang, schiebt einen Zahn, und die Zahnstange bewegt sich.",
    "In einer Umdrehung der Schraube wandert das Gewinde um den Abstand von einem Gewindegang zum nächsten. Das ist derselbe Abstand wie von einem Zahn zum nächsten. Eine Umdrehung bringt die Zahnstange also um einen Zahn weiter. Mit einer Zahnstange lässt sich eine Drehung gut in einen langsamen, kräftigen, geraden Schub verwandeln.",
    "Die Schraube dreht sich ein paar Umdrehungen in die eine Richtung, dann ein paar zurück. Probiere Ein Gang aus, dann Zwei Gänge. Bei zwei Gängen bringt jede Umdrehung die Zahnstange um zwei Zähne weiter. Die Schraube dreht sich gleich viel, aber die Zahnstange geht doppelt so weit."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Schnecke und die Zahnstange sind wie gezeichnet. Die Platte dahinter, die beiden Lager, die Schiene, auf der die Zahnstange gleitet, die Größen und die Zahl der Zähne sind erfunden. Die Schraube dreht sich hin und her, weil die Zahnstange nicht unendlich lang ist. Die Schnecke mit zwei Gängen wurde zum Vergleich hinzugefügt.",
  values: { " turns": " Umdrehungen", " mm down": " mm nach unten" },
  text: "Die Drehbewegung der Schnecke erzeugt eine geradlinige Bewegung der Zahnstange."
});
