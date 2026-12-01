M507.tr(367, {
  title: "Parallellineal mit Skala",
  lede: "Zwei Schienen sind durch schwingende Arme verbunden, sodass die untere Schiene immer parallel zur oberen bleibt. Ein gebogener Messingbogen an der unteren Schiene kreuzt eine Skala an der oberen und zeigt, wie weit die Schienen auseinander sind. So kannst du Linien im richtigen Abstand ziehen, ohne jede einzeln zu messen.",
  alt: "Zwei lange flache Lineale übereinander auf einem Blatt Papier, durch zwei schräge Arme verbunden. Ein gebogener Messingstreifen steigt vom unteren Lineal auf und kreuzt eine Skala aus feinen Strichen am unteren Rand des oberen Lineals. Ein Bleistift zieht Linien am unteren Rand des unteren Lineals entlang.",
  parts: {
    held: { name: "Obere Schiene", note: "Wird flach auf dem Papier gehalten. Ein Elfenbeinstreifen an ihrem unteren Rand trägt die Skala." },
    moving: { name: "Untere Schiene", note: "Gleitet auf dem Blatt nach unten und dreht sich nie. Ihr unterer Rand führt den Bleistift." },
    arms: { name: "Schwingende Arme", note: "Zwei gleich lange Arme, an beiden Schienen angelenkt. Sie halten die Schienen parallel." },
    arc: { name: "Messingbogen", note: "An der unteren Schiene befestigt. Achte darauf, wo er die Skala kreuzt. Diese Stelle zeigt dir den Abstand der Schienen." },
    pencil: { name: "Bleistift", note: "Zeichnet am unteren Rand der unteren Schiene entlang. Schau, wie sich die Linien reihen, jede im gleichen Abstand zur letzten." }
  },
  controls: { step: { label: "Abstand zwischen den Linien", presets: { "2": "Eng", "4": "Mittel", "5": "Weit" } } },
  speed: { label: "Tempo", unit: " Zyklen/min" },
  readouts: { g: "Abstand", n: "Linien" },
  how: [
    "Die beiden Schienen sind durch zwei gleich lange Arme verbunden. Schwingen die Arme, gleitet die untere Schiene nach unten und zur Seite, dreht sich aber nie. Ihre Kante zeigt also immer in dieselbe Richtung wie die der oberen Schiene.",
    "Der Messingbogen ist an der unteren Schiene befestigt. Kommen die Schienen näher, wandert der Bogen an der Skala der oberen Schiene entlang. Jeder Strich der Skala entspricht einem Abstand, also kannst du den Abstand ohne ein extra Lineal ablesen.",
    "Das Lineal schließt sich ein Stück, bevor jede Linie gezogen wird. Probiere den engen Abstand aus, dann den weiten, und schau, wie weit der Bogen jedes Mal an der Skala wandert."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeichnete geschwungene Arme, hier sind es einfache Stäbe. Das Blatt Papier und der Bleistift wurden hinzugefügt, um die Linien zu zeigen. Die Skalenstriche sind so gesetzt, dass sie zum Bogen passen, wie er hier gezeichnet ist. Im echten Gebrauch hältst du die obere Schiene und schiebst die untere. Alle Größen sind erfunden.",
  values: { " of ": " von " },
  text: "Ein Parallellineal, mit dem Linien in verlangten Abständen gezogen werden können, ohne sie vorher abzustecken. Der untere Rand der oberen Schiene hat eine geteilte Elfenbeinskala, auf der die Lage des äußeren Randes des Messingbogens die Weite zwischen den Schienen anzeigt."
});
