M507.tr(306, {
  title: "Dreibeinhemmung",
  lede: "Ein Gewicht will ein Rad mit nur drei Zähnen drehen. Das Rad sitzt in einer Öffnung in einer Platte am Pendel. Zwei Stufen am Rand der Öffnung halten abwechselnd einen Zahn an, sodass sich das Rad bei jedem Schwung um ein Sechstel einer Umdrehung weiterdreht.",
  alt: "Eine breite, flache Platte mit einer langen Öffnung, die oben links und unten rechts breiter ist. In der Öffnung sitzt ein kleines Rad mit drei gebogenen Beinen. Die Spitze eines Beins berührt eine kleine Stufe am oberen Rand der Öffnung. Die Platte ist quer an zwei senkrechten Stäben eines Pendels befestigt, das oben an einem Stift hängt.",
  parts: {
    wheel: { name: "Hemmungsrad", note: "Ein Gewicht, das nicht gezeigt wird, will es immer im Uhrzeigersinn drehen. Es hat drei Beine mit scharfen Spitzen. Achte auf das rote Bein." },
    plate: { name: "Platte mit Paletten", note: "Eine Platte, die am Pendel festgeschraubt ist. Der Rand ihrer Öffnung hat oben eine kleine Stufe und unten eine weitere. Diese Stufen sind die Paletten. Die Beine des Rads ruhen darauf und schieben sie." },
    pend: { name: "Pendel", note: "Zwei Stäbe, die an einem Stift hängen und die Platte tragen, mit einem schweren Pendelgewicht darunter. Ihre Länge bestimmt, wie schnell es schwingt." }
  },
  controls: { len: { label: "Pendellänge", presets: { "345": "Kurz", "385": "Mittel", "425": "Lang" } } },
  readouts: { beat: "Schläge", swing: "Ausschlag" },
  how: [
    "Das Rad will sich im Uhrzeigersinn drehen. Links kommt ein Bein hoch, und seine Spitze trifft von unten auf den gebogenen Rand der oberen Palette. Dort ruht sie, und das Rad steht still. Dieser Rand ist ein Stück eines Kreises um den Stift des Pendels, darum kann die Platte an der Spitze vorbeigleiten, ohne das Rad zu bewegen.",
    "Schwingt das Pendel nach rechts, gleitet die Ecke der Palette von der Spitze ab. Das Bein ist frei und läuft gegen die senkrechte Seite der Stufe. Nun schiebt es die Platte nach rechts, in die Richtung, in die das Pendel schon geht. Dieser Stoß hält das Pendel in Schwung. Rutscht die Spitze unter der Ecke durch, landet das nächste Bein auf der unteren Palette. Beim Zurückschwingen geschieht unten dasselbe, mit dem Stoß nach links.",
    "Das Pendel bestimmt das Tempo. Ein langes Pendel schwingt langsamer, darum liegen die Schläge weiter auseinander. Probiere Kurz aus, dann Lang, und zähle die Schläge."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Das obere Ende des Pendels, das Pendelgewicht, die Rückplatte und die Maße sind erfunden. Das Pendel ist hier viel kürzer als ein echtes, darum sind die Ruheränder der Öffnung deutlich gebogen und der Ausschlag ist groß. In der Zeichnung sehen sie gerade aus. Das Gewicht, das das Rad dreht, fehlt, und sein Zug wird als gleichmäßig angenommen. Die Beine gleiten ohne Reibung auf den Paletten, und nur das Pendel und das Rad werden ein wenig gebremst.",
  values: { " a min": " pro Minute" },
  text: "Dreibeinige Pendelhemmung. Die Paletten sind in einer Öffnung in einer am Pendel befestigten Platte ausgebildet, und die drei Zähne des Hemmungsrads wirken abwechselnd auf die obere und die untere Palette. Ein Zahn ist beim Wirken auf die obere Palette gezeigt."
});
