M507.tr(296, {
  title: "Ankerhemmung",
  lede: "Eine Uhr hält die Zeit mit einem kleinen Rad, das an einer aufgerollten Feder hin und her schwingt. Jeder Schwung kippt einen wippenden Hebel um, und der Hebel lässt das Hemmungsrad um einen halben Zahn weiter. Fast jede Uhr zum Aufziehen funktioniert so.",
  alt: "Ein Rad mit spitzen, geneigten Zähnen. Darüber wippt ein flaches Teil auf einem Stift, dessen hakenförmige Spitzen auf beiden Seiten in die Zähne hängen. Ein Arm des Teils reicht nach links und endet in einer kleinen Gabel. Die Gabel passt um einen Stift auf einer kleinen Scheibe, die auf der Achse eines größeren schwingenden Rades mit aufgerollter Feder sitzt.",
  parts: {
    wheel: { name: "Hemmungsrad", note: "Die Zugfeder der Uhr, die nicht gezeigt wird, will es ständig im Uhrzeigersinn drehen. Achte auf den roten Punkt, um zu sehen, wie es in kleinen Schritten weiterrückt." },
    anchor: { name: "Anker und Hebel", note: "Ein flaches Teil, das auf einem Stift wippt. Seine beiden hakenförmigen Spitzen, Paletten genannt, fangen abwechselnd einen Zahn. Sein langer Arm, der Hebel, endet in einer Gabel mit einer Kerbe." },
    balance: { name: "Unruh", note: "Ein Rad, das in die eine Richtung schwingt und dann in die andere. Die kleine Scheibe auf seiner Achse trägt einen Stift. Achte darauf, wie der rote Stift bei jedem Schwung einmal in die Kerbe der Gabel geht." },
    spring: { name: "Spiralfeder", note: "Ein aufgerollter Streifen, mit dem äußeren Ende am Gestell und mit dem inneren an der Unruh befestigt. Sie zieht die Unruh immer zurück zur Mitte." }
  },
  controls: { spring: { label: "Spiralfeder", options: { s: "Weich", m: "Mittel", h: "Hart" } } },
  readouts: { beat: "Schläge", swing: "Ausschlag" },
  how: [
    "Das Hemmungsrad will sich immer drehen, aber der Anker lässt es nicht. Eine Palette sitzt im Weg eines Zahns und hält ihn fest. Den größten Teil jedes Schwungs berührt die Unruh gar nichts.",
    "In der Mitte des Schwungs läuft der rote Stift in die Kerbe der Gabel und kippt den Hebel um. Das hebt die Palette von ihrem Zahn ab. Das Ende der Palette ist schräg, deshalb schiebt der Zahn beim Abgleiten den Anker weiter in dieselbe Richtung. Nun gibt die Gabel dem Stift einen kleinen Tritt, der die Unruh in Gang hält. Die andere Palette ist inzwischen eingefallen und fängt den nächsten Zahn.",
    "Die Unruh und ihre Feder bestimmen das Tempo, wie ein Gewicht, das an einer Feder federt. Eine harte Feder zieht die Unruh stärker zurück, deshalb schwingt sie schneller, und die Uhr tickt schneller. Probiere Weich aus, dann Hart, und zähle die Schläge."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Unruh mit ihrer aufgerollten Feder, die beiden Stifte, die den Hebel anhalten, die Rückplatte und die Größen sind erfunden. Die Zähne sind hier gerade und in der Zeichnung gebogen. Die Zugfeder fehlt, und ihr Druck auf das Rad wird als gleichmäßig angenommen. Die Teile stoßen und gleiten ohne Reibung aufeinander, und nur die Unruh und das Rad werden ein wenig gebremst.",
  values: { " a min": " pro Minute" },
  text: "Ankerhemmung. Der Anker oder das Stück, B, das die Paletten trägt, ist am Hebel, E, C, befestigt, an dessen einem Ende eine Kerbe, E, ist. Auf einer Scheibe, die auf der Welle der Unruh befestigt ist, sitzt ein kleiner Stift, der in der Mitte jeder Schwingung in die Kerbe eingreift und die Palette zwischen den Zähnen des Hemmungsrades ein- und austreten lässt. Das Rad gibt jeder der Paletten abwechselnd einen Impuls, wenn es einen Zahn verlässt, und der Hebel gibt dem Unruhrad abwechselnd Impulse in entgegengesetzten Richtungen."
});
