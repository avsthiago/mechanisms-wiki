M507.tr(356, {
  title: "Bohnenbergers Maschine",
  lede: "Eine schwere Kugel dreht sich in drei Ringen, jeder frei drehbar im nächsten. Wie auch immer der Ständer gedreht oder gekippt wird, die Achse der sich drehenden Kugel zeigt weiter in dieselbe Richtung. Schiffe und Flugzeuge nutzen dieselbe Idee, um ihre Richtung im Blick zu behalten.",
  alt: "Ein großer, senkrechter Ring auf einem kurzen Ständer. Darin dreht sich ein zweiter Ring auf Zapfen oben und unten. Darin dreht sich ein dritter Ring auf Zapfen an seinen Seiten und trägt eine schwere Kugel auf einer Achse.",
  parts: {
    outer: { name: "Äußerer Ring und Ständer", note: "Das Teil, das du in der Hand hältst. Hier steht es auf einem Tablett, das langsam gedreht und gekippt wird." },
    mid: { name: "Mittlerer Ring", note: "Dreht sich auf zwei Zapfen im äußeren Ring, einem oben und einem unten." },
    inner: { name: "Innerer Ring", note: "Dreht sich auf zwei Zapfen im mittleren Ring. Er hält die beiden Enden der Kugelachse." },
    ball: { name: "Kugel", note: "Eine schwere Kugel, die sich auf ihrer Achse dreht. Achte auf die rote Spitze der Achse. Solange sich die Kugel dreht, zeigt die Spitze weiter in dieselbe Richtung. Die Kugel ist viel langsamer gezeichnet, als sie sich wirklich dreht." }
  },
  controls: { spin: { label: "Kugel", options: { on: "Dreht sich", off: "Angehalten" } } },
  readouts: { s: "Ständer gedreht", a: "Achse gedreht" },
  speed: { label: "Tempo des Ständers", unit: " U/min" },
  how: [
    "Achte auf die rote Spitze der Achse, während sich der Ständer unter ihr dreht und kippt. Der Ständer und der äußere Ring laufen herum. Die Spitze folgt nicht. Sie zeigt weiter auf dieselbe Stelle im Raum.",
    "Die drei Ringe drehen sich auf Zapfen, die quer zueinander stehen. Zusammen lassen sie den Ständer in jede Richtung lehnen oder drehen, ohne die Kugel zu verdrehen. Und eine schnell drehende Kugel behält ihre Richtung, wenn nichts sie verdreht. Die Ringe schwingen also um die Kugel, und die Kugel bleibt, wie sie war.",
    "Probiere Angehalten aus. Eine Kugel, die sich nicht dreht, hat nichts, das sie stabil hält. Die kleine Reibung in den Zapfen reicht, um sie mit dem Ständer mitzunehmen. Lass sie dann wieder drehen und sieh, wie die Spitze still bleibt."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Das Tablett, die Art, wie es gedreht und gekippt wird, und alle Maße sind erfunden. Die Zapfen gelten als vollkommen frei, solange sich die Kugel dreht, sodass die Achse überhaupt nicht wandert. Eine echte wandert langsam. Bei angehaltener Kugel werden die Ringe einfach mit dem Ständer herumgetragen. Die Kugel ist viel langsamer gezeichnet, als sie sich wirklich dreht.",
  keep: ["Bohnenbergers"],
  text: "Bohnenbergers Maschine, die dieselbe Neigung rotierender Körper zeigt. Sie besteht aus drei Ringen A, A', A², die ineinander angeordnet und durch Zapfen im rechten Winkel zueinander verbunden sind. Der kleinste Ring A² enthält die Lager für die Achse einer schweren Kugel B. Wird die Kugel in schnelle Drehung versetzt, so behält ihre Achse die Richtung bei, gleichgültig wie die Lage der Ringe verändert wird; und der Ring A², der sie trägt, widersteht einem beträchtlichen Druck, der ihn zu verschieben sucht."
});
