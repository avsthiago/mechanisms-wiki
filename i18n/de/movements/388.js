M507.tr(388, {
  title: "Vorschubwalzen einer Hobelmaschine",
  lede: "Ein Brett wird in einer Hobelmaschine zwischen zwei Walzen hindurchgezogen. Die glatte Walze unten trägt es. Die gezahnte Walze oben beißt sich hinein und schiebt es voran.",
  alt: "Ein langes Brett zwischen zwei Walzen. Die untere Walze ist groß und glatt. Die obere Walze hat Zähne rund um ihren Rand und drückt auf die Oberseite des Bretts.",
  parts: {
    lower: { name: "Glatte Walze", note: "Eine große glatte Walze unter dem Brett. Die Maschine dreht sie, und sie trägt das Brett vorwärts. Achte auf den roten Streifen auf ihrer Fläche." },
    upper: { name: "Gezahnte Walze", note: "Eine kleinere Walze mit Zähnen. Sie drückt auf das Brett, und ihre Zähne fassen das Holz. Das Brett dreht sie." },
    board: { name: "Brett", note: "Das Holz, das zugeführt wird. Es bewegt sich nach rechts. Die rote Markierung auf seiner Fläche wandert mit." }
  },
  controls: { t: { label: "Dicke des Bretts", options: { "16": "Dünn", "28": "Mittel", "44": "Dick" } } },
  readouts: { bd: "Brett", lo: "Glatte Walze", up: "Gezahnte Walze" },
  how: [
    "Das Brett gleitet nach rechts zwischen den zwei Walzen. Die glatte Walze dreht sich unter ihm im Uhrzeigersinn. Die gezahnte Walze dreht sich darüber in die andere Richtung. Beide Walzen berühren das Brett.",
    "Die glatte Walze wird angetrieben, also schiebt sie das Brett durch Reibung voran. Die Zähne der oberen Walze graben sich ins Holz, also können sie nicht rutschen. Das Brett dreht die gezahnte Walze. Die gezahnte Walze ist kleiner, daher dreht sie sich schneller als die glatte.",
    "Probiere ein dünnes Brett aus und dann ein dickes. Die obere Walze steigt auf dem dicken Brett höher, sodass sie immer auf das Holz drückt. Die Drehzahlen der Walzen ändern sich nicht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut, die nur die Walzen und das Brett zeigt. Die Seitenplatten, die die Wellen halten, wurden hinzugefügt, und die Feder oder das Gewicht, das die gezahnte Walze nach unten drückt, ist weggelassen. Die Zähne berühren das Brett hier nur. In einer echten Maschine graben sie sich etwas ein. Das Brett ist lang gezeichnet, und die Markierungen darauf zeigen, wie es sich bewegt.",
  values: {},
  text: "Vorschubbewegung von Woodworths Hobelmaschine, eine glatte tragende Walze und eine gezahnte obere Walze."
});
