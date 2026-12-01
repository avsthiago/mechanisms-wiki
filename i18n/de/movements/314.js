M507.tr(314, {
  title: "Chronometerhemmung mit Hebel",
  lede: "Ein Unruhrad schwingt an einer aufgerollten Feder hin und her und gibt die Zeit an. Ein schaukelnder Hebel mit zwei Haken hält das Hemmungsrad zwischen den Schwüngen still. Lässt der Hebel los, schiebt ein Zahn des Rads die Unruh selbst und nicht den Hebel.",
  alt: "Ein Rad mit spitzen, geneigten Zähnen. Rechts davon schaukelt ein aufrechter Hebel auf einem Stift, mit einem gebogenen Stück quer daran, das oben und unten in einer hakenförmigen Spitze endet. Das obere Ende des Hebels läuft in eine kleine Gabel aus, knapp unter der Achse einer runden Rolle oben rechts. Ein Finger ragt aus der Rolle zu den Zähnen des Rads.",
  parts: {
    wheel: { name: "Hemmungsrad", note: "Die Zugfeder der Uhr, die nicht gezeigt wird, will es immer im Uhrzeigersinn drehen. Achte auf den roten Punkt, dann siehst du, wie es in einem langen und einem kurzen Schritt weiterrückt." },
    anchor: { name: "Hebel und Paletten", note: "Ein Stück, das auf einem Stift schaukelt. Seine beiden hakenförmigen Spitzen, Paletten genannt, halten abwechselnd einen Zahn. Sie halten nur. Das Rad schiebt sie nie weiter. Das obere Ende des Hebels ist eine Gabel mit einer Kerbe." },
    balance: { name: "Unruh", note: "Ein Rad, das erst in die eine, dann in die andere Richtung schwingt. Die Rolle auf seiner Achse trägt einen Stift, der die Gabel bewegt, und einen Finger. Achte darauf, wie der rote Finger von einem Zahn einen Stoß bekommt." },
    spring: { name: "Unruhfeder", note: "Ein aufgerollter Streifen, außen am Rahmen und innen an der Unruh befestigt. Sie zieht die Unruh immer zur Mitte zurück." }
  },
  controls: { spring: { label: "Unruhfeder", options: { s: "Weich", m: "Mittel", h: "Steif" } } },
  readouts: { beat: "Schläge", swing: "Ausschlag" },
  how: [
    "Das Hemmungsrad will sich immer drehen, aber eine Palette des Hebels steht einem Zahn im Weg und hält ihn fest. Die meiste Zeit jedes Schwungs berührt die Unruh gar nichts.",
    "Schwingt die Unruh gegen den Uhrzeigersinn, läuft der Stift an ihrer Rolle in die Kerbe der Gabel und kippt den Hebel um. Die obere Palette gleitet von ihrem Zahn ab, und das Rad ist frei. Ein Zahn nahe der Rolle trifft den roten Finger und schiebt ihn herum. Dieser Stoß hält die Unruh in Schwung. Dann hält die untere Palette das Rad an.",
    "Beim Zurückschwingen kippt der Stift den Hebel wieder um. Das Rad rutscht nur ein kurzes Stück, von der unteren zur oberen Palette, und gibt keinen Stoß. Die Unruh bekommt also bei zwei Schlägen einen Stoß. Probiere Weich aus, dann Steif, und zähle die Schläge."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Unruh mit ihrer aufgerollten Feder, die Rückplatte, die Zahl der Zähne und die Maße sind erfunden. Die beiden Stifte, die den Hebel anhalten, sind in der Zeichnung vorhanden. Der Finger an der Rolle ist hier gerade und in der Zeichnung gebogen. Die Zugfeder fehlt, und ihr Druck auf das Rad wird als gleichmäßig angenommen. Die Teile stoßen und gleiten ohne Reibung aufeinander, und nur die Unruh und das Rad werden ein wenig gebremst.",
  values: { " a min": " pro Minute" },
  text: "Chronometerhemmung mit Hebel. Hier sehen die Paletten, A, B, und der Hebel aus wie bei der Hebelhemmung 296; diese Paletten sperren aber nur das Hemmungsrad und geben keinen Impuls. Den Impuls geben die Zähne des Hemmungsrads unmittelbar an eine Palette, C, die an der Unruh befestigt ist."
});
