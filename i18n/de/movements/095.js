M507.tr(95, {
  title: "Schiefe Scheibe und Stange",
  lede: "Eine Scheibe sitzt auf einer senkrechten Welle, aber schräg gestellt. Wenn sich die Welle dreht, taumelt die Scheibe, und eine senkrechte Stange, die auf ihr ruht, wird hochgeschoben und sinkt wieder ab. Aus einer Drehung wird eine gerade Auf-und-ab-Bewegung.",
  alt: "Eine senkrechte Welle läuft durch einen Lagerblock an einer Wand. Oben auf der Welle sitzt eine flache runde Scheibe, zu einer Seite geneigt. Eine senkrechte Stange, von zwei Führungen an einem Pfosten gehalten, ruht auf dem hohen Rand der Scheibe.",
  parts: {
    disc: { name: "Welle und schiefe Scheibe", note: "Die Welle dreht sich in ihrem Lager. Die Scheibe sitzt schräg auf ihr, deshalb geht ihr Rand beim Drehen auf und ab." },
    rod: { name: "Stange", note: "Sie ruht durch ihr eigenes Gewicht auf der Scheibe und gleitet in zwei Führungen auf und ab. Ihr abgerundetes Ende reibt an der Scheibe entlang." },
    mark: { name: "Markierungsring", note: "Ein Ring auf der Stange. Achte darauf, wie er steigt und fällt, einmal bei jeder Umdrehung der Welle." }
  },
  controls: { tilt: { label: "Neigung der Scheibe", options: { "6": "Gering", "13": "Wie gezeichnet", "22": "Steil" } } },
  readouts: { w: "Welle", t: "Hub der Stange" },
  how: [
    "Die Stange steht über dem Rand der Scheibe, und ihr abgerundetes Ende ruht auf der Oberseite. Wenn die hohe Seite der Scheibe unter der Stange ist, ist die Stange am höchsten. Eine halbe Umdrehung später ist die tiefe Seite darunter, und die Stange ist gesunken.",
    "Die Stange sitzt immer genau auf der Scheibe, ihre Höhe ist also die Höhe der Scheibenfläche darunter. Die Scheibe ist flach und geneigt, deshalb steigt und fällt die Höhe gleichmäßig, einmal pro Umdrehung. Die Stange bewegt sich genau auf und ab, nie zur Seite.",
    "Je steiler die Neigung, desto weiter bewegt sich die Stange. Probiere Gering aus, dann Steil, und achte auf den roten Ring und die Anzeige des Hubs."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Maße, das runde Ende der Stange, die beiden Führungen und der Pfosten, der sie hält, die Nabe, der Ring und das Ende der Welle sind erfunden. Brown zeigt die Stange ohne Führung auf der Scheibe ruhend, deshalb wurde eine Führung hinzugefügt, die sie aufrecht hält. Die Stange wird nur von ihrem Gewicht nach unten gehalten. Die geringe und die steile Neigung wurden zum Vergleich hinzugefügt.",
  values: { " rpm": " U/min" },
  text: "Wenn man die senkrechte Welle dreht, überträgt die schiefe Scheibe eine hin- und hergehende geradlinige Bewegung auf die senkrechte Stange, die auf ihrer Oberfläche ruht."
});
