M507.tr(322, {
  title: "Dreiecks-Parallellineal",
  lede: "Zwei Dreiecke sind aus einem Rechteck geschnitten und mit ihren schrägen Kanten aneinandergelegt. Eines gleitet am anderen entlang, und seine Unterkante zeigt immer in dieselbe Richtung. Ein Bleistift an dieser Kante zieht Linien, die sich nie treffen.",
  alt: "Zwei flache rechtwinklige Dreiecke auf einem Blatt Papier, Kante an Kante entlang ihrer langen, schrägen Seite, mit je einem Fingerloch. Ein Bleistift zieht waagerechte Linien an der Unterseite des unteren Dreiecks entlang, während es gleitet.",
  parts: {
    held: { name: "Festgehaltenes Dreieck", note: "Es wird flach auf das Papier gedrückt und bleibt still. Seine schräge Kante ist die Laufbahn." },
    moving: { name: "Gleitendes Dreieck", note: "Es gleitet an der Laufbahn entlang. Seine Unterkante wandert über das Blatt nach unten, dreht sich aber nie." },
    pencil: { name: "Bleistift", note: "Er zeichnet an der Unterkante des gleitenden Dreiecks entlang. Achte darauf, wie sich die Linien häufen." }
  },
  controls: { step: { label: "Abstand zwischen den Linien", presets: { "8": "Eng", "14": "Mittel", "20": "Weit" } } },
  speed: { label: "Tempo", unit: " Zyklen/min" },
  readouts: { s: "Gleitweg", n: "Linien" },
  how: [
    "Schau auf die langen, schrägen Kanten. Sie liegen Fläche an Fläche, darum kann sich das gleitende Dreieck nur entlang dieser Linie bewegen. Beim Gleiten kann es sich nicht drehen.",
    "Weil es nur gleitet, behält jede Kante ihre Richtung. Der Bleistift läuft jedes Mal an der Unterkante entlang, darum zeigen alle Linien in dieselbe Richtung und treffen sich nie. Je weiter das Dreieck gleitet, desto weiter liegen die Linien auseinander.",
    "Probiere Eng aus, dann Weit. Ein längerer Gleitweg ergibt größere Abstände, aber die Linien bleiben parallel."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Das Blatt Papier und der Bleistift wurden hinzugefügt, damit man die Linien sieht. Die beiden Dreiecke sind gleich dick, jedes mit einem Fingerloch wie gezeichnet. Beim wirklichen Gebrauch drückst du ein Dreieck mit einer Hand fest und schiebst das andere; hier bleibt das obere still. Die Maße sind erfunden.",
  values: { "of": "von" },
  text: "Eine sehr bequeme Bauart eines Parallellineals zum Zeichnen, hergestellt, indem man ein Viereck entlang der Diagonale durchschneidet, wodurch zwei rechtwinklige Dreiecke, A und B, entstehen. Man benutzt es, indem man die Hypotenuse des einen Dreiecks auf der des anderen gleiten lässt."
});
