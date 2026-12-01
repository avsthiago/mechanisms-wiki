M507.tr(313, {
  title: "Chronometerhemmung mit Federraste",
  lede: "Das ist die Hemmung eines Schiffschronometers, einer sehr genauen Uhr, mit der man früher den Ort eines Schiffs auf See bestimmte. Ein kleiner Anschlag an einem federnden Hebel hält das Hemmungsrad fest. Die Unruh gibt es für einen Moment frei, bekommt einen Stoß und schwingt dann allein weiter.",
  alt: "Ein Rad mit Sägezähnen. Darüber rechts sitzt eine runde Rolle mit einem kleinen herausragenden Klotz, auf der Achse einer schwingenden Unruh. Ein langer, dünner Hebel steht rechts vom Rad aufrecht, an seinem Fuß in einem Klotz befestigt. Ein kleiner Anschlag am Hebel fängt einen Zahn. Ein zweiter, dünnerer Streifen liegt am Hebel entlang, läuft unter einem Haken an dessen oberem Ende durch und reicht fast bis zur Achse der Unruh.",
  parts: {
    wheel: { name: "Hemmungsrad", note: "Die Zugfeder, die nicht gezeigt wird, will es immer im Uhrzeigersinn drehen. Achte auf den roten Punkt, dann siehst du, wie es Zahn für Zahn weiterrückt." },
    detent: { name: "Hebel und Anschlag", note: "Ein federnder Hebel, an seinem Fuß befestigt. Der kleine Anschlag an seiner Seite sperrt einen Zahn des Rads. Ein Haken am oberen Ende greift über die dünne Feder." },
    thin: { name: "Auslösefeder", note: "Ein schwacher Streifen, am Hebel befestigt. Sein Ende ragt über den Haken hinaus. Wird er zum Hebel hin gedrückt, nimmt er den Hebel mit. Wird er in die andere Richtung gedrückt, biegt er sich allein." },
    balance: { name: "Unruh", note: "Ein Rad, das erst in die eine, dann in die andere Richtung schwingt. Auf seiner Achse sitzen eine große Rolle mit einem Klotz, den das Rad schiebt, und ein kleiner Bolzen, der die Auslösefeder anstößt." },
    spring: { name: "Unruhfeder", note: "Ein aufgerollter Streifen, außen am Rahmen und innen an der Unruh befestigt. Sie zieht die Unruh immer zur Mitte zurück." }
  },
  controls: { spring: { label: "Unruhfeder", options: { s: "Weich", m: "Mittel", h: "Steif" } } },
  readouts: { beat: "Schläge", swing: "Ausschlag" },
  how: [
    "Das Hemmungsrad will sich immer drehen. Ein Zahn ruht auf dem kleinen Anschlag am Hebel, darum kann sich das Rad nicht bewegen. Die meiste Zeit ihres Schwungs berührt die Unruh gar nichts.",
    "Schwingt die Unruh gegen den Uhrzeigersinn, fängt der kleine Bolzen nahe ihrer Achse das Ende der Auslösefeder und drückt sie gegen den Haken. Dann muss sich auch der Hebel bewegen, und der Anschlag lässt seinen Zahn los. Das Rad springt vor. Ein anderer Zahn, der neben der großen Rolle wartet, läuft gegen den Klotz an der Rolle und gibt der Unruh einen Stoß. Der Hebel federt rechtzeitig zurück und fängt den nächsten Zahn.",
    "Beim Zurückschwingen biegt der Bolzen die Auslösefeder nur vom Hebel weg und rutscht vorbei. Nichts wird freigegeben, darum rückt das Rad bei zwei Schlägen um einen Zahn weiter. Die Unruhfeder bestimmt das Tempo. Probiere Weich aus, dann Steif, und zähle die Schläge."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Unruh mit ihrer aufgerollten Feder, die Rückplatte, die Zahl der Zähne und die Maße sind erfunden. Der Hebel ist hier gerade und in der Zeichnung gebogen, und die Auslösefeder zeigt geradewegs auf die Achse der Unruh. Beide Federn sind als steife Streifen auf Gelenken gezeigt, der Hebel an seinem Fuß und die Auslösefeder am Haken, statt sich entlang ihrer Länge zu biegen. Die Zugfeder fehlt, und ihr Druck auf das Rad wird als gleichmäßig angenommen. Die Teile stoßen und gleiten ohne Reibung aufeinander, und nur die Unruh und das Rad werden ein wenig gebremst.",
  values: { " a min": " pro Minute" },
  text: "Chronometerhemmung in der Form, wie sie heute üblicherweise gebaut wird. Dreht sich die Unruh in Pfeilrichtung, drückt der Zahn, V, an der Spindel die Auslösefeder gegen den Hebel, schiebt den Hebel zur Seite und löst die Raste vom Zahn des Hemmungsrads. Kehrt die Unruh zurück, drückt der Zahn, V, die Auslösefeder zur Seite und läuft an ihr vorbei, ohne den Hebel zu bewegen, der dann am Anschlag, E, ruht. P ist die einzige Palette, auf die der Impuls gegeben wird."
});
