M507.tr(298, {
  title: "Alte Uhrenhemmung",
  lede: "Ein gezahntes Rad wird von der Feder der Uhr angetrieben. Zwei schräge Blätter an einer wippenden Stange lassen es Zahn für Zahn passieren. Zahnräder verbinden die Stange mit einer großen Unruh, die hin und her schwingt und das Ganze bremst.",
  alt: "Ein kleines, aufrechtes Rad mit Sägezähnen ringsum, tief links. Eine dünne Stange läuft knapp über seiner Oberseite quer, mit zwei kleinen schrägen Blättern darauf über den Zähnen. An ihrem rechten Ende trägt die Stange ein Zahnrad mit Zähnen auf der Stirnfläche. Dieses Rad dreht ein kleines Zahnrad auf einer senkrechten Stange, und ein sehr großer, flacher Ring, die Unruh, sitzt wie eine Tischplatte oben auf der senkrechten Stange.",
  parts: {
    wheel: { name: "Hemmungsrad", note: "Die Feder der Uhr, die nicht gezeigt wird, will es ständig drehen. Seine oberen Zähne laufen unter der wippenden Stange entlang. Achte darauf, wie der rote Punkt in kleinen Schritten herumgeht." },
    verge: { name: "Stange, Blätter und Zahnrad", note: "Die Stange wippt hin und her. Ihre beiden Blätter sind in entgegengesetzte Richtungen geneigt, und jeder Zahn muss ein Blatt zur Seite keilen, um vorbeizukommen. Das Zahnrad am Ende hat seine Zähne auf der Stirnfläche." },
    balance: { name: "Unruh", note: "Ein großer Ring auf einer senkrechten Stange mit einem kleinen Zahnrad. Die Zahnräder lassen ihn dreimal so weit schwingen wie die wippende Stange. Sein Gewicht sorgt dafür, dass jeder Schlag Zeit braucht." }
  },
  controls: { tau: { label: "Zug der Feder", presets: { "60": "Schwach", "100": "Mittel", "160": "Stark" } } },
  readouts: { beat: "Schläge", swing: "Ausschlag" },
  how: [
    "Die Feder dreht das Hemmungsrad, deshalb laufen die Zähne oben von rechts nach links unter der Stange entlang. Ein Zahn trifft das erste Blatt. Das Blatt ist schräg, deshalb keilt der Zahn es zur Seite, und das dreht die Stange. Die Zahnräder geben die Drehung an die große Unruh weiter.",
    "Das Blatt schwingt zur Seite, bis der Zahn an seiner Kante vorbeirutscht. Das Rad springt weiter, aber ein anderer Zahn trifft sofort das zweite Blatt. Dieses Blatt ist in die andere Richtung geneigt, deshalb wird die Stange nun zurückgeschoben. Die schwere Unruh braucht einen Moment, um anzuhalten, und währenddessen schiebt das Blatt das Rad sogar ein wenig rückwärts. Dann schwingt die Unruh in die andere Richtung. Jeder Stoß und jedes Abrutschen ist ein Schlag.",
    "Nichts außer dem Gewicht der Unruh bestimmt hier das Tempo. Zieht die Feder stärker, wird die Unruh schneller hin und her geworfen, und die Uhr geht zu schnell. Deshalb gingen alte Uhren schlecht. Probiere Schwach aus, dann Stark, und zähle die Schläge."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown gibt keine Beschreibung, deshalb ist die Arbeitsweise der beiden Paletten die beste Deutung seines Bildes. Sie sind hier als flache Blätter gebaut, die schräg auf der Stange sitzen. Die Pfosten, der Sockel, die Zähnezahlen und die Größen sind erfunden. Die Brücke, die in einer echten Uhr das obere Ende der Unruh hält, fehlt, ebenso die Feder, die das Rad antreibt. Die Reibung, die den Schwung gleichmäßig hält, ist eine einfache Schätzung.",
  values: { " a min": " pro Minute" },
  text: "Eine altmodische Uhrenhemmung."
});
