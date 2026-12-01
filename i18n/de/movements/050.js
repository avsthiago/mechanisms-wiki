M507.tr(50, {
  title: "Doppeltes Kardangelenk",
  lede: "Zwei Kardangelenke mit einer kurzen Lasche dazwischen führen die Drehung um zwei Knicke herum. Ein einzelnes Gelenk lässt die zweite Welle in jeder Umdrehung schneller und langsamer werden. Das zweite Gelenk macht das rückgängig, deshalb dreht sich die letzte Welle so gleichmäßig wie die erste.",
  alt: "Zwei Wellen fallen nach links und rechts ab wie ein Dach. Jede wird zu einer Gabel aus breitem flachem Band, am fernen Ende offen. Dazwischen liegt eine flache Lasche in Form einer Brille, ihre beiden Ringe öffnen sich zu den Wellen hin. Ein schweres flaches Kreuz mit vier breiten Enden ist in jedem Gelenk eingesteckt, an den Spitzen einer Wellengabel und eines Rings der Lasche. Jede Welle endet in einem kleinen Lager auf einem Pfosten und trägt einen roten Zeiger.",
  parts: {
    drive: { name: "Antriebswelle", note: "Dreht sich mit gleichmäßiger Geschwindigkeit. Ihre Gabel ist an zwei Enden des ersten Kreuzes festgesteckt. Achte auf ihren roten Zeiger." },
    driven: { name: "Abtriebswelle", note: "Ihre Gabel ist an zwei Enden des zweiten Kreuzes festgesteckt. Achte auf ihren roten Zeiger und vergleiche ihn mit dem auf der Antriebswelle." },
    link: { name: "Mittlere Lasche", note: "Zwei Gabeln aus flachem Band in einem Stück, wie eine Brille mit offenen Außenseiten. Sie wird in jeder Umdrehung zweimal schneller und langsamer." },
    cross: { name: "Kreuze", note: "Jedes Kreuz ist ein flaches Stück mit vier breiten Enden. Zwei Enden sind in der Lasche festgesteckt und zwei in der Gabel einer Welle." }
  },
  controls: {
    bend: { label: "Knick an jedem Gelenk", presets: { 0: "Gerade", 20: "Etwas geknickt", 40: "Wie gezeichnet" } },
    twist: { label: "Gabeln der mittleren Lasche", options: { line: "In einer Linie", quarter: "Um ein Viertel gedreht" } }
  },
  readouts: { in: "Antrieb", mid: "Mitte", out: "Abtrieb" },
  how: [
    "Die linke Welle dreht die mittlere Lasche durch das erste Kreuz. Die Lasche dreht die rechte Welle durch das zweite Kreuz. Jede Gabel kann auf ihrem Stiftpaar schwenken, deshalb kann die Wellenlinie an beiden Gelenken knicken.",
    "Ein geknicktes Gelenk gibt die Drehung nicht gleichmäßig weiter. Achte auf die Anzeige Mitte. Die Lasche läuft in jeder Umdrehung zweimal schneller als die Antriebswelle und zweimal langsamer. Aber das zweite Gelenk ist genauso stark geknickt und macht dasselbe rückwärts. Jedes Mal, wenn die Lasche schneller wird, bremst das zweite Gelenk die Drehung um denselben Betrag wieder ab. So dreht sich die Abtriebswelle gleichmäßig.",
    "Das funktioniert nur, wenn die beiden Gabeln der Lasche flach in einer Linie liegen. Probiere Um ein Viertel gedreht aus und achte auf die Anzeige Abtrieb. Jetzt verstärkt das zweite Gelenk das Schwanken, statt es aufzuheben. Probiere dann Gerade und Wie gezeichnet mit den Gabeln in einer Linie."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt nur die beiden Wellenenden, die mittlere Lasche und die beiden Kreuze. Die flachen Stäbe mit einem Stift an jedem Ende, die quer über die Vorderseite seiner Zeichnung laufen, werden hier als Arme der Kreuze von vorn gesehen gelesen. Die Lager, Pfosten und der Sockel, die roten Zeiger und alle Größen sind erfunden. Der Knickregler und die Möglichkeit, eine Gabel der Lasche um ein Viertel zu drehen, wurden hinzugefügt, um zu zeigen, warum die Gabeln in einer Linie gebaut werden.",
  values: {},
  text: "Zwei Arten von Kardangelenken."
});
