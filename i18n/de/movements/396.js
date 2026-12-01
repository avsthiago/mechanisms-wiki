M507.tr(396, {
  title: "Reeds Anker- und Hebelhemmung",
  lede: "Eine Unruh schwingt an einer Spiralfeder hin und her und gibt den Takt an. Ein Hebel hält das Hemmungsrad zwischen den Schwingungen fest. Die Unruh bekommt bei jeder Schwingung einen Stoß: in die eine Richtung über den Hebel, in die andere direkt von einem Zahn des Rades.",
  alt: "Links eine große Unruh. Rechts ein kleineres Rad mit spitzen, schräg stehenden Zähnen, das ihren Rand überlappt. Ein gerader Hebel liegt quer über der Mitte des gezahnten Rads. Sein linkes Ende ist eine kleine Gabel neben einer Rolle auf der Achse der Unruh. Sein rechtes Ende schwingt auf einem Stift und trägt ein gebogenes Stück mit einer Hakenspitze oberhalb und unterhalb des Rads.",
  parts: {
    wheel: { name: "Hemmungsrad", note: "Die Zugfeder der Uhr, nicht gezeigt, will es ständig im Uhrzeigersinn drehen. Achte auf den roten Punkt, er rückt in zwei Schritten weiter, einem längeren und einem kürzeren." },
    anchor: { name: "Hebel und Paletten", note: "Ein Teil, das auf einem Stift schwingt. Seine zwei Hakenspitzen, Paletten genannt, halten abwechselnd einen Zahn. Die obere hält nur. Die untere hat ein schräges Ende, auf das ein Zahn drücken kann. Das ferne Ende des Hebels ist eine Gabel mit einer Kerbe." },
    balance: { name: "Unruh", note: "Ein Rad, das erst in die eine, dann in die andere Richtung schwingt. Die Rolle auf seiner Achse trägt einen roten Stift, der die Gabel bewegt, und einen langen Finger mit einem roten Punkt. Achte darauf, wie ein Zahn bei einer Schwingung den Finger schiebt und bei der nächsten die Gabel den Stift." },
    spring: { name: "Spiralfeder", note: "Ein aufgewickelter Streifen, außen am Rahmen und innen an der Unruh befestigt. Sie zieht die Unruh immer in die Mitte zurück." }
  },
  controls: { spring: { label: "Spiralfeder", options: { s: "Weich", m: "Mittel", h: "Steif" } } },
  readouts: { beat: "Schläge", swing: "Ausschlag" },
  how: [
    "Das Hemmungsrad will sich immer drehen, aber eine Palette des Hebels steht einem Zahn im Weg und hält es fest. Fast die ganze Schwingung über berührt die Unruh gar nichts.",
    "Schwingt die Unruh gegen den Uhrzeigersinn, läuft der rote Stift auf ihrer Rolle in die Kerbe der Gabel und stößt den Hebel um. Die obere Palette rutscht von ihrem Zahn ab, und das Rad ist frei. Ein Zahn neben der Rolle trifft den Finger und schiebt die Unruh weiter. Dann stoppt die untere Palette das Rad.",
    "Bei der Rückschwingung stößt der Stift den Hebel in die andere Richtung. Das Ende der unteren Palette ist schräg. Während der Zahn von ihr abgleitet, schiebt er den Hebel, und die Gabel schiebt den Stift. So wird die Unruh bei beiden Schwingungen angestoßen, und das Rad wird bei jedem Stoß nur einmal freigegeben. Probiere Weich aus, dann Steif, und zähle die Schläge."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Spiralfeder, die Rückplatte, die Zähnezahl und die Größen sind erfunden. Die Unruh sitzt näher am Hemmungsrad als in der Zeichnung, und der Finger an ihrer Rolle ist länger und gerade, damit ein Zahn ihn erreichen kann. Die zwei Stifte, die den Hebel anhalten, stehen in der Zeichnung. Die Zugfeder ist weggelassen, und ihr Schub auf das Rad wird als gleichmäßig angenommen. Die Teile stoßen und gleiten aufeinander, ohne zu reiben, und nur die Unruh und das Rad werden ein wenig gebremst.",
  values: { " a min": " pro Minute" },
  text: "G. P. Reeds patentierte Anker- und Hebelhemmung für Taschenuhren. Der Hebel ist so mit der Chronometerhemmung verbunden, dass der gesamte Antrieb, der der Unruh in einer Richtung gegeben wird, über den Hebel übertragen wird, und der gesamte Antrieb in der Gegenrichtung unmittelbar auf die Chronometer-Antriebspalette übertragen wird, wobei das Hemmungsrad bei jedem von diesem Rad gegebenen Antrieb nur einmal verriegelt und entriegelt wird."
});
