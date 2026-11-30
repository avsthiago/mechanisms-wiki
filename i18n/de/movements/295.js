M507.tr(295, {
  title: "Zylinderhemmung, Rad aus der Nähe",
  lede: "Das ist eine Zylinderhemmung von oben gesehen. Keilförmige Zähne rutschen einer nach dem anderen durch ein Rohr, dessen halbe Wand weggeschnitten ist. Jeder Zahn gibt dem Rohr beim Hineingehen einen kleinen Stoß und noch einen beim Herauskommen.",
  alt: "Von oben gesehen sitzt ein dicker Halbring, die aufgeschnittene Wand eines Rohrs, im Weg einer Reihe keilförmiger Zähne am Rand eines großen Rades. Ein Zahn ist im Halbring, und der nächste wartet außerhalb. Eine blasse Unruh und eine aufgerollte Feder liegen darüber.",
  parts: {
    wheel: { name: "Hemmungsrad", note: "Die Zugfeder, die nicht gezeigt wird, will es ständig drehen. Jeder Zahn ist ein kleiner Keil auf einem Pfosten. Achte darauf, wie der rote Zahn durch den Zylinder geht." },
    cyl: { name: "Zylinder", note: "Ein dünnes Rohr, dessen halbe Wand dort weggeschnitten ist, wo die Zähne durchgehen. Ein Zahn ruht zuerst auf der Außenseite der Wand, dann auf der Innenseite." },
    balance: { name: "Unruh", note: "Ein schwerer Ring, fest oben am Zylinder. Er schwingt den Zylinder hin und her und bestimmt das Tempo." },
    spring: { name: "Spiralfeder", note: "Eine feine aufgerollte Feder. Sie zieht die Unruh immer zurück zur Mitte, deshalb schwingt sie weiter." }
  },
  controls: { k: { label: "Spiralfeder", presets: { "20": "Weich", "40": "Mittel", "80": "Hart" } } },
  readouts: { beat: "Schläge", swing: "Ausschlag" },
  how: [
    "Du schaust gerade von oben in das Rohr, das Zylinder heißt. Der dicke Halbring ist seine Wand. Die andere Hälfte ist weggeschnitten. Eine Feder, die nicht gezeigt wird, will das Hemmungsrad drehen, deshalb kommen seine Zähne von rechts auf den Zylinder zu. Ein Zahn wird aufgehalten, wenn seine Spitze auf die Außenseite der Wand trifft.",
    "Die Unruh dreht den Zylinder, bis das Ende der Wand an der Spitze vorbei ist. Der Zahn gleitet hinein, und sein schräger Rücken schiebt das Ende der Wand nach oben und herum. Das ist der Stoß, der die Unruh in Gang hält. Dann ruht die Spitze an der Innenseite der Wand. Beim Zurückschwingen ist das andere Ende der Wand an der Spitze vorbei. Der Zahn gleitet hinaus und gibt einen Stoß in die andere Richtung.",
    "Die Spiralfeder zieht die Unruh zurück zur Mitte, und das bestimmt das Tempo. Eine harte Feder macht die Schwünge schneller, deshalb gehen die Zähne schneller vorbei. Probiere Weich aus, dann Hart, und sieh dem roten Zahn zu."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung und Beschreibung nachgebaut. Brown zeichnet den Zylinder mit gepunkteten Linien in mehreren Stellungen zugleich. Hier wird er einmal gezeigt und bewegt sich. Die Unruh, die Spiralfeder und das obere Ende des Zylinders sind blass gezeichnet, damit du die Zähne darunter sehen kannst. Wähle eines davon, um es massiv zu sehen. Der Pfeil in Browns Zeichnung zeigt in die andere Richtung als das Rad hier, weil Zähne dieser Form nur funktionieren, wenn ihre tiefen Stellen vorn liegen. Der Kranz, die Arme und die Pfosten des Rades, die Unruh, die Spiralfeder, die Platte und die Größen sind erfunden. Die Reibung, die den Schwung gleichmäßig hält, ist eine einfache Schätzung.",
  values: { " a min": " pro Minute" },
  text: "Eine Zylinderhemmung. 294 zeigt den Zylinder in Perspektive, und 295 zeigt einen Teil des Hemmungsrades in großem Maßstab und stellt die verschiedenen Stellungen dar, die der Zylinder, A, B, während einer Schwingung einnimmt. Die Paletten, a, b, c, am Rad ruhen abwechselnd auf der Innen- und der Außenseite des Zylinders. Oben am Zylinder ist das Unruhrad befestigt. Die Palettenzähne des Rades sind abgeschrägt, damit der Impuls der Unruh erhalten bleibt, indem sie an der abgeschrägten Kante des Zylinders gleiten."
});
