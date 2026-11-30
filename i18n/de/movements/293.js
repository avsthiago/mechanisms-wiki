M507.tr(293, {
  title: "Duplexhemmung",
  lede: "Ein Rad hat hier zwei Aufgaben. Seine langen, spitzen Zähne lehnen an einer kleinen Rolle auf der Unruh und halten das Rad still. Seine kurzen Stifte geben der Unruh einen Stoß, einmal bei jedem Hin- und Rückschwung. Sie wurde in Taschenuhren verwendet.",
  alt: "Ein Rad mit langen, spitzen Zähnen am Rand und einem Kranz kurzer Stifte, die von seiner Fläche aufragen. Über dem oberen Rand des Rades liegt die Achse einer schwingenden Unruh. Eine kleine Rolle mit einer Kerbe sitzt auf dieser Achse dort, wo die Spitze eines Zahns sie berührt, und ein langer, dünner Arm reicht von der Achse hinunter zu den Stiften.",
  parts: {
    wheel: { name: "Hemmungsrad", note: "Die Zugfeder der Uhr, die nicht gezeigt wird, will es ständig im Uhrzeigersinn drehen. Die langen Zähne halten es fest, und die kurzen Stifte auf seiner Fläche übernehmen das Schieben. Achte auf den roten Punkt, um zu sehen, wie es weiterrückt." },
    roller: { name: "Rolle und Palette", note: "Beide sitzen fest auf der Achse der Unruh. Die kleine Rolle hat eine Kerbe, die einen Zahn durchlässt. Der lange Arm, Palette genannt, wird von den Stiften geschoben." },
    balance: { name: "Unruh", note: "Ein Rad, das in die eine Richtung schwingt und dann in die andere. Es nimmt die Rolle und die Palette mit herum." },
    spring: { name: "Spiralfeder", note: "Ein aufgerollter Streifen, mit dem äußeren Ende am Gestell und mit dem inneren an der Unruh befestigt. Sie zieht die Unruh immer zurück zur Mitte." }
  },
  controls: { spring: { label: "Spiralfeder", options: { s: "Weich", m: "Mittel", h: "Hart" } } },
  readouts: { beat: "Schläge", swing: "Ausschlag" },
  how: [
    "Das Rad will sich immer drehen. Die Spitze eines langen Zahns lehnt an der kleinen Rolle, deshalb kann sich das Rad nicht bewegen. Die Rolle dreht sich mit der Unruh hin und her, und der Zahn gleitet nur darauf.",
    "Die Rolle hat eine Kerbe. Schwingt die Unruh gegen den Uhrzeigersinn, kommt die Kerbe herum, der Zahn rutscht hinein und wird durchgetragen. Das Rad ist frei und springt vorwärts. Sofort holt ein Stift am Rad die Palette ein und schiebt sie weiter. Dieser Stoß hält die Unruh in Gang. Dann landet der nächste lange Zahn auf der Rolle, und das Rad hält wieder an.",
    "Beim Zurückschwingen trifft die Kerbe den Zahn aus der anderen Richtung. Der Zahn taucht ein Stück ein und wird wieder hinausgeschoben, deshalb rückt das Rad nicht weiter. So gibt es einen Schritt auf zwei Schläge. Die Spiralfeder bestimmt das Tempo. Probiere Weich aus, dann Hart, und zähle die Schläge."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut, die nur die Oberseite des Rades zeigt. Der Rest des Rades, die Unruh mit ihrer aufgerollten Feder, die Rückplatte und die Größen sind erfunden. Die Palette ist hier gerade und in der Zeichnung gebogen. Die Kerbe wurde an die Stelle der Rolle gedreht, an der sie sein muss, damit das Rad funktioniert. Die Zugfeder fehlt, und ihr Druck auf das Rad wird als gleichmäßig angenommen. Der Zahn gleitet ohne Reibung auf der Rolle, und nur die Unruh und das Rad werden ein wenig gebremst.",
  values: { " a min": " pro Minute" },
  text: "Duplexhemmung für Taschenuhren, so genannt, weil sie die Eigenschaften des Stirnrades und des Kronenrades verbindet. Die Achse der Unruh trägt die Palette, B, die bei jeder Schwingung von den Kronenzähnen einen Impuls erhält. In die Achse, A, des Unruhrades ist eine Kerbe geschnitten, in die die Zähne am Rand des Rades nacheinander fallen, nachdem jeweils einer der Kronenzähne die Impulspalette, B, passiert hat."
});
