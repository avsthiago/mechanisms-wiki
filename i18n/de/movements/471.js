M507.tr(471, {
  title: "Hotchkiss' Lufthammer",
  lede: "Eine Kurbel bewegt einen Zylinder auf und ab. Der Hammer hängt an einem Kolben darin und wird von nichts als eingeschlossener Luft gehalten. Die Luft wirkt wie eine Feder, so wird der Hammer härter nach unten geschleudert, als die Kurbel allein ihn drücken könnte.",
  alt: "Ein hohes schmales Gestell mit rundem Oberteil. Darin gleitet ein kurzer Zylinder zwischen den Seiten auf und ab, bewegt von einer Stange von einer Kurbel dahinter. Eine Stange von einem Kolben im Zylinder trägt einen Hammerkopf hinab über einen Amboss auf dem Sockel.",
  parts: {
    crank: { name: "Kurbel und Welle", note: "Von der Maschine gedreht. Sie treibt alles andere an." },
    cyl: { name: "Zylinder", note: "Er gleitet zwischen den Seiten des Gestells auf und ab. Er ist vorn aufgeschnitten, damit du den Kolben und die Luft siehst." },
    ham: { name: "Kolben und Hammer", note: "Nichts bindet ihn an den Zylinder. Er wird nur von der Luft über und unter dem Kolben gehalten. Der Hammerkopf sitzt am Ende seiner Stange." },
    rod: { name: "Pleuel", note: "Verbindet die Kurbel mit der Rückseite des Zylinders." },
    pin: { name: "Kurbelzapfen", note: "Achte darauf, wie er herumläuft. Er bestimmt, wo der Zylinder ist, aber nicht, wo der Hammer ist." }
  },
  speed: { label: "Kurbelgeschwindigkeit" },
  readouts: { lo: "Luft unten", hi: "Luft oben", bl: "Letzter Schlag" },
  closed: "Zylinder",
  how: [
    "Die Kurbel hebt und senkt den Zylinder. Der Hammer ist nicht daran gebunden. Ein kleines Loch in der Mitte der Zylinderwand lässt Luft ein, und der Kolben schließt es, wenn er daran vorbeigleitet.",
    "Geht der Zylinder nach oben, wird die Luft unter dem Kolben zusammengedrückt und hebt den Hammer wie eine Feder. Kommt der Zylinder schnell herunter, bleibt der Hammer zurück, und die Luft über dem Kolben wird stark zusammengedrückt. Gleich nachdem die Kurbel den tiefsten Punkt passiert hat, federt diese Luft zurück und schleudert den Hammer auf den Amboss.",
    "Probiere eine langsame Kurbel aus: Der Hammer fährt nur mit und landet sanft. Probiere dann eine schnelle und achte auf die Luft über dem Kolben und die Geschwindigkeit des Schlags. Wähle Geschlossen, um den Zylinder so zu sehen, wie er von außen aussieht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Der Zylinder ist vorn aufgeschnitten. Das Lager hinten für die Kurbelwelle, der Sockel, der Amboss und alle Größen sind erfunden. Die Bewegung wird aus dem Gewicht des Hammers und dem Druck der Luft auf jeder Seite des Kolbens berechnet, zusammengedrückt, wie Luft in einer Pumpe. Sie ist verlangsamt, und die Luftfeder ist auf die niedrige Geschwindigkeit abgestimmt. Die blauen Punkte zeigen die Luft: dichter, wo sie zusammengedrückt ist.",
  values: { " atm": " atm", " m/s": " m/s", "None yet": "Noch keiner" },
  keep: ["atm"],
  text: "Hotchkiss' atmosphärischer Hammer; er bezieht die Kraft seines Schlags aus Druckluft. Der Hammerkopf C ist an einem Kolben befestigt, der in einen Zylinder B passt, welcher durch eine Stange D mit einer Kurbel A auf der umlaufenden Antriebswelle verbunden ist. Wenn der Zylinder aufsteigt, wird die durch das Loch e eintretende Luft unter dem Kolben zusammengedrückt und hebt den Hammer. Wenn der Zylinder absteigt, wird die durch das Loch e eintretende Luft oben zusammengedrückt und gespeichert, um durch ihre augenblickliche Ausdehnung den Schlag zu erzeugen, nachdem Kurbel und Pleuel den unteren Totpunkt überschritten haben."
});
