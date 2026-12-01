M507.tr(33, {
  title: "Ellipsenräder",
  lede: "Zwei ovale Zahnräder drehen sich gegenseitig. Das erste dreht sich gleichmäßig, aber das zweite wird in jeder Umdrehung zweimal schneller und langsamer. Maschinen nutzten das, wenn sich ein Teil in einem Moment schnell und im nächsten langsam bewegen sollte.",
  alt: "Zwei ovale Zahnräder nebeneinander auf einer aufrechten Platte, ihre Zähne greifen ineinander. Das linke steht aufrecht und das rechte liegt waagerecht. Das linke Rad treibt an, und ein roter Streifen markiert das rechte Rad.",
  parts: {
    drive: { name: "Antriebsrad", note: "Ein ovales Zahnrad, das sich mit gleichmäßiger Geschwindigkeit dreht. In einer echten Maschine würde es ein Motor oder ein Wasserrad drehen." },
    driven: { name: "Abtriebsrad", note: "Ein ovales Zahnrad derselben Form. Achte auf seinen roten Streifen. Er eilt voraus und bleibt dann zurück, zweimal in jeder Umdrehung." }
  },
  controls: { shape: { label: "Radform", options: { round: "Fast rund", oval: "Oval", long: "Langes Oval" } } },
  readouts: { in: "Antrieb", out: "Abtrieb" },
  how: [
    "Das blaue Zahnrad dreht sich gleichmäßig. Achte nun auf den roten Streifen am orangefarbenen Zahnrad. Er eilt voraus und bleibt dann zurück, zweimal in jeder Umdrehung. Beide Räder schaffen jede volle Umdrehung trotzdem zusammen. Ein Minuszeichen in der Anzeige bedeutet die andere Richtung.",
    "Der Grund ist die Stelle, an der sich die Zähne berühren. Wenn ein langes Ende des blauen Rades auf eine flache Seite des orangefarbenen Rades trifft, sind die blauen Zähne weit von ihrer Welle entfernt und die orangefarbenen nah an ihrer. Ein langer Hebel treibt einen kurzen an, also dreht sich das orangefarbene Rad schneller. Eine Vierteldrehung später ist es umgekehrt, und das orangefarbene Rad dreht sich langsamer.",
    "Die beiden Wellen bewegen sich nie. Wo das eine Rad übersteht, muss das andere um genau so viel zurückstehen. Probiere Fast rund aus, dann Langes Oval. Je länger das Oval, desto stärker steigt und fällt die Geschwindigkeit."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeichnet echte Ellipsen, jede auf einer Welle durch ihre Mitte. Zwei echte Ellipsen, die so gehalten werden, können nicht im Eingriff bleiben, deshalb haben die Ovale hier eine etwas andere Form, die richtig aufeinander abrollt. Die Platte, die die Wellen hält, die Größen und die Zähnezahl sind erfunden. Die Wahl der Form wurde hinzugefügt, um zu zeigen, was sie ändert.",
  values: {},
  text: "Ellipsen-Stirnräder. Sie werden dort verwendet, wo eine Drehbewegung mit veränderlicher Geschwindigkeit verlangt wird, und die Änderung der Geschwindigkeit wird durch das Verhältnis der Längen der großen und der kleinen Achse der Ellipsen bestimmt."
});
