M507.tr(124, {
  title: "Bogenbohrer",
  lede: "Ein Bogen wird an seiner Sehne hin und her geschoben. Die Sehne ist einmal um eine kleine Rolle am Bohrer gewickelt, darum dreht sich der Bohrer erst in die eine, dann in die andere Richtung. Das gerade Hin und Her einer Hand wird zu einem schnellen Drehen.",
  alt: "Ein gebogener Bogen verläuft schräg von unten links nach oben rechts. Seine gerade Sehne berührt eine kleine runde Spule, von der Stirnseite gesehen, und ist einmal um sie gewickelt. Eine lange dünne Spindel mit spitzem Bohrer läuft durch die Spule auf einen Block dahinter zu.",
  parts: {
    bow: { name: "Bogen", note: "Ein federnder gebogener Stab, den die Hand an seiner Sehne hin und her schiebt. Er dreht sich nie." },
    string: { name: "Sehne", note: "Zwischen den zwei Spitzen des Bogens gespannt und einmal um die Spule gewickelt. Achte auf die roten Perlen, die mit ihr wandern." },
    spindle: { name: "Spindel und Spule", note: "Die dünne Stange und die kleine Rolle darauf. Die Sehne dreht die Spule, also dreht sich die Stange erst in die eine, dann in die andere Richtung. Achte auf den roten Streifen an der Spule." },
    bit: { name: "Bohrer", note: "Eine Spitze am Ende der Spindel. Er dreht sich mit der Spindel und liegt auf dem Block dahinter." }
  },
  controls: { wheel: { label: "Spule", options: { wide: "Breit", narrow: "Schmal" } } },
  speed: { label: "Hübe", unit: " pro Minute" },
  readouts: { bow: "Bogen", rpm: "Spindel" },
  how: [
    "Schieb den Bogen an seiner Sehne entlang, dann gleitet die Sehne an der Spule vorbei. Die Sehne kann nicht rutschen, also nimmt sie die Spule mit. Ziehst du den Bogen zurück, dreht sich auch die Spule zurück.",
    "Die Sehne ist einmal um die Spule gewickelt, darum verlässt sie die Spule an einer Seite vorn und an der anderen hinten. Der Bogen bewegt sich so weit wie die Sehne. Die roten Perlen an der Sehne zeigen das. Am Ende jedes Hubs hält der Bogen kurz an, und die Spindel auch.",
    "Der Bohrer dreht sich mit der Spindel und schneidet, wo er berührt. Probiere die breite Spule aus, dann die schmale, und vergleiche, wie weit sich die Spindel bei jedem Hub dreht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Zeichnung zeigt die Spule von der Stirnseite, darum sind die Spindel, der Bohrer, der Block, der Pfosten und der Arm, der das obere Ende der Spindel hält, erfunden. Die Sehne ist einmal herumgewickelt gezeigt, mit einer kleinen Lücke zwischen den beiden Seiten. Die Maße sind erfunden. Die schmale Spule wurde ergänzt, um die Wirkung der Größe zu zeigen.",
  text: "Fiedelbohrer. Die hin und her gehende geradlinige Bewegung des Bogens, dessen Sehne um die Rolle an der Spindel mit dem Bohrer läuft, erzeugt eine wechselnde Drehbewegung des Bohrers."
});
