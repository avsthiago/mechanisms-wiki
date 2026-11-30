M507.tr(407, {
  title: "Spitzbögen zeichnen",
  lede: "Ein federnder Holzstreifen wird von einer Schnur zu einer Kurve gebogen. Ein Bleistift, der am gebogenen Streifen entlanggeführt wird, zeichnet die Kurve. So entsteht ohne Zirkel ein glatter Spitzbogen, egal wie weit die Öffnung ist.",
  alt: "Eine lange flache Stange liegt unten quer, mit einem Schlitz und einem Schieber. Ein dünner gebogener Holzstreifen steht an ihrem linken Ende neben einer Wand auf, biegt sich nach rechts über und wird von einer Schnur gehalten, die am Schieber festgebunden ist.",
  parts: {
    bar: { name: "Schlitzstange", note: "Die lange flache Stange unten. Sie liegt am Fuß der Wand an. Ein kleiner Block an ihrem linken Ende hält den Streifen aufrecht." },
    slide: { name: "Schieber mit Stift", note: "Gleitet im Schlitz entlang und trägt den Stift, an dem die Schnur festgebunden ist. Sein Verschieben bestimmt, wie breit der Bogen wird." },
    arch: { name: "Federnder Streifen", note: "Ein dünner Streifen aus elastischem Holz. Er steht an seinem Fuß aufrecht und biegt sich, wenn die Schnur sein Ende nach unten zieht." },
    cord: { name: "Schnur", note: "Verbindet das Ende des Streifens mit dem Stift am Schieber. Sie bleibt gerade und zieht den Streifen hinüber." },
    pencil: { name: "Bleistift", note: "Läuft an der Außenkante des gebogenen Streifens entlang. Achte auf die rote Linie, die er hinterlässt." }
  },
  controls: { w: { label: "Breite des Bogens", presets: { "170": "Schmal", "215": "Mittel", "240": "Breit" } } },
  readouts: { s: "Schieber", h: "Höhe" },
  speed: { label: "Geschwindigkeit", unit: " Zyklen/min" },
  how: [
    "Der Streifen steht an seinem Fuß aufrecht und wird von einem kleinen Block gehalten. Die Schnur zieht an seinem anderen Ende gerade nach unten. Achte darauf, wie sich der Streifen nach rechts wölbt, während der Schieber im Schlitz nach außen geht.",
    "Ein federnder Streifen biegt sich dort am stärksten, wo der Zug am größten ist, und das ist nahe seinem Fuß. Er biegt sich also auf ganzer Länge glatt und knickt nie. Der Bleistift an seinem Ende zeichnet diese glatte Kurve auf das Papier.",
    "Der Schieber kann an jeder Stelle des Schlitzes anhalten. Probiere Schmal aus, dann Breit, und sieh, wie der Bogen niedriger und flacher wird, je breiter er ist."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Das Papier dahinter, die Wand und der Bleistift sind hinzugefügt, damit man die Linie sieht. Brown befestigt den Bleistift am Streifen, hier wird er einfach am Streifen entlanggeführt, sobald dieser gebogen ist. Der Streifen biegt sich wie ein echter federnder Streifen, seine Form wird für jede Schieberstellung berechnet. Brown sagt nicht, wie die Schnur auf der richtigen Länge gehalten wird, hier wird sie einfach kürzer, während sich der Streifen biegt. Die Größen sind erfunden.",
  text: "Gerät zum Zeichnen von Spitzbögen. Die waagerechte Stange ist geschlitzt und mit einem Schieber versehen, der einen Stift für die Schnurschlinge hat. Die Bogenstange aus elastischem Holz ist im rechten Winkel zur Waagerechten befestigt. Die waagerechte Stange wird mit ihrer Oberkante an die Rückseite der Bogenstange gelegt, mit der einen Kante in der Ansatzlinie, entlang der Laibung der Öffnung, und die letztere Stange wird gebogen, bis ihre Oberseite den Scheitel des Bogens trifft, wobei das Stützstück an ihrem Fuß die tangentiale Beziehung zur Laibung sichert; der Bleistift ist an der Bogenstange an ihrer Verbindung mit der Schnur befestigt."
});
