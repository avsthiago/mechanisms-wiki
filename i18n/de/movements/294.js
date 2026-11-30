M507.tr(294, {
  title: "Zylinderhemmung",
  lede: "Eine Uhr braucht etwas, das ihre Räder immer nur einen kleinen Schritt weiterdrehen lässt. Hier übernimmt das ein dünnes Rohr, dessen halbe Wand weggeschnitten ist. Die Zähne eines Rades rutschen beim Schwingen einer nach dem anderen durch das Rohr.",
  alt: "Ein dünnes Rohr liegt auf der Seite, mit einer langen Kerbe in der Wand, sodass man hineinsehen kann. Darunter hängt ein gezahntes Rad, von dem ein kleiner keilförmiger Zahn in der Kerbe sitzt. Eine ringförmige Unruh und eine aufgerollte Feder sind an einem Ende des Rohrs befestigt.",
  parts: {
    wheel: { name: "Hemmungsrad", note: "Die Zugfeder, die nicht gezeigt wird, will es ständig drehen. Jeder Zahn ist ein kleiner Keil auf einem Pfosten. Achte darauf, wie der rote Zahn durch den Zylinder geht." },
    cyl: { name: "Zylinder", note: "Ein dünnes Rohr, dessen halbe Wand dort weggeschnitten ist, wo die Zähne durchgehen. Ein Zahn ruht zuerst auf der Außenseite der Wand, dann auf der Innenseite." },
    balance: { name: "Unruh", note: "Ein schwerer Ring, fest oben am Zylinder. Er schwingt den Zylinder hin und her und bestimmt das Tempo." },
    spring: { name: "Spiralfeder", note: "Eine feine aufgerollte Feder. Sie zieht die Unruh immer zurück zur Mitte, deshalb schwingt das Rad weiter." }
  },
  controls: { k: { label: "Spiralfeder", presets: { "20": "Weich", "40": "Mittel", "80": "Hart" } } },
  readouts: { beat: "Schläge", swing: "Ausschlag" },
  how: [
    "Das Rohr heißt Zylinder. Die Hälfte seiner Wand ist dort weggeschnitten, wo die Zähne durchgehen. Eine Feder, die nicht gezeigt wird, will das Hemmungsrad drehen, aber ein Zahn wird von der Außenseite der Wand aufgehalten. Die Unruh schwingt den Zylinder herum, bis die Schnittkante am Zahn vorbei ist. Dann rutscht der Zahn in den Zylinder.",
    "Jeder Zahn ist ein Keil. Gleitet er hinein, drückt sein schräger Rücken auf die Schnittkante und gibt der Unruh einen kleinen Stoß. Dann stößt die Spitze des Zahns gegen die Innenseite der Wand. Die Unruh schwingt zurück, die andere Schnittkante passiert die Spitze, und der Zahn gleitet hinaus. Dabei gibt er einen zweiten Stoß in die andere Richtung. Der nächste Zahn landet dann auf der Außenseite der Wand.",
    "Die Spiralfeder zieht die Unruh zurück zur Mitte, und das bestimmt das Tempo. Eine harte Feder zieht stärker, deshalb sind die Schwünge schneller, und das Rad dreht sich schneller. Probiere Weich aus, dann Hart, und zähle die Schläge."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung und Beschreibung nachgebaut. Brown zeichnet hier nur den Zylinder. Das Hemmungsrad, die Unruh, die Spiralfeder und ihr Pfosten, die Platte und alle Größen sind erfunden. Die Brücke, die in einer echten Uhr das obere Ende der Unruh hält, fehlt, ebenso die Feder, die das Rad antreibt. Das Hemmungsrad, die Unruh und die Spiralfeder sind blass gezeichnet, damit der Zylinder deutlich zu sehen ist. Wähle eines davon, um es massiv zu sehen. Die Reibung, die den Schwung gleichmäßig hält, ist eine einfache Schätzung.",
  values: { " a min": " pro Minute" },
  text: "Eine Zylinderhemmung. 294 zeigt den Zylinder in Perspektive, und 295 zeigt einen Teil des Hemmungsrades in großem Maßstab und stellt die verschiedenen Stellungen dar, die der Zylinder, A, B, während einer Schwingung einnimmt. Die Paletten, a, b, c, am Rad ruhen abwechselnd auf der Innen- und der Außenseite des Zylinders. Oben am Zylinder ist das Unruhrad befestigt. Die Palettenzähne des Rades sind abgeschrägt, damit der Impuls der Unruh erhalten bleibt, indem sie an der abgeschrägten Kante des Zylinders gleiten."
});
