M507.tr(299, {
  title: "Alte Uhrhemmung",
  lede: "Ein Rad mit großen Sägezähnen am Rand wird von einem Gewicht gedreht. Zwei Arme an einer wippenden Stange fangen seine Zähne abwechselnd, sodass es Schritt für Schritt weiterrückt. Ein Pendel an der Stange bestimmt das Tempo. So hielten alte Uhren die Zeit.",
  alt: "Ein breites, aufrechtes Band wie eine Krone, mit einigen großen Sägezähnen in der Oberkante. Knapp darüber zeigt eine Stange gerade auf dich, von vorn gesehen als kleiner Kreis. Zwei kurze Arme spreizen sich von der Stange nach unten, einer zu jeder Seite. Ein Arm erreicht einen Zahn auf der nahen Seite des Bandes und der andere einen Zahn auf der fernen Seite. Ein Pendel hängt hinter dem Band an der Stange.",
  parts: {
    wheel: { name: "Kronenrad", note: "Seine Zähne stehen am Rand wie die Zacken einer Krone. Ein Gewicht, das nicht gezeigt wird, will es ständig drehen. Achte darauf, wie der rote Streifen Schritt für Schritt herumgeht." },
    verge: { name: "Stange und Arme", note: "Die Stange liegt quer über dem Rad. Ein Arm hängt in die Zähne auf der nahen Seite und der andere in die Zähne auf der fernen Seite. Die Arme heißen Paletten." },
    pend: { name: "Pendel", note: "An der Stange befestigt, deshalb wippen beide zusammen. Seine Länge bestimmt, wie schnell sie wippen." }
  },
  controls: { len: { label: "Pendellänge", presets: { "100": "Kurz", "150": "Mittel", "200": "Lang" } } },
  readouts: { beat: "Schläge", swing: "Ausschlag" },
  how: [
    "Du schaust entlang der wippenden Stange. Das Gewicht zieht das Kronenrad herum, deshalb bewegen sich die Zähne, die dir am nächsten sind, nach rechts und die Zähne auf der fernen Seite nach links. Ein naher Zahn drückt auf einen Arm und schiebt ihn weg. Das dreht die Stange und schwingt den anderen Arm nach unten in die Zähne auf der fernen Seite.",
    "Der erste Arm schwingt hoch, bis sein Zahn unter dem Ende wegrutscht. Das Rad springt weiter, aber sofort landet ein ferner Zahn auf dem zweiten Arm. Dieser Zahn schiebt die Stange zurück in die andere Richtung. Das Pendel hält nicht sofort an, deshalb schiebt der Arm das Rad für einen Moment sogar rückwärts. Jeder Stoß und jedes Abrutschen ist ein Schlag, und das Rad rückt bei zwei Schlägen um einen Zahn weiter.",
    "Das Pendel bestimmt, wie lange jeder Schwung dauert. Ein langes Pendel schwingt langsamer, deshalb liegen die Schläge weiter auseinander, und das Rad dreht sich langsamer. Probiere Kurz aus, dann Lang, und zähle die Schläge."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt nur das Band aus Zähnen und die beiden Arme auf ihrer Stange. Das Pendel, die Pfosten, der Sockel, die Welle unter dem Rad und die Größen sind erfunden, und das Gewicht, das das Rad dreht, fehlt. Die Arme sind etwas kürzer, als Brown sie zeichnet, damit jeder Zahn rechtzeitig gefangen wird. Das Pendel muss zum Start angestoßen werden, wie bei einer echten Uhr. Die Reibung, die den Schwung gleichmäßig hält, ist eine einfache Schätzung.",
  values: { " a min": " pro Minute" },
  text: "Eine altmodische Uhrhemmung."
});
