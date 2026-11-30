M507.tr(6, {
  title: "Schwingendes Segment und gekreuzte Riemen",
  lede: "Ein Hebel schaukelt ein halbes Rad auf und ab. Ein Riemen, der am halben Rad festgebunden ist, dreht darunter zwei Scheiben, erst in die eine Richtung und dann zurück. Die Scheiben drehen sich weiter als der Hebel.",
  alt: "Ein waagerechter Balken mit einem Knauf an jedem Ende, befestigt an einem halben Rad, das unter seinem Drehpunkt hängt. Zwei Riemenstränge verlassen das halbe Rad, kreuzen sich und laufen nach unten zu zwei Scheiben mit Speichen. Der Riemen läuft außen um jede Scheibe und unten von der einen zur anderen.",
  parts: {
    lever: { name: "Hebel und halbes Rad", note: "Ein Balken mit einem Knauf an jedem Ende, befestigt an einem halben Rad, einem Segment. Sie schaukeln zusammen um einen Drehpunkt." },
    belt: { name: "Riemen", note: "Ein Band, dessen beide Enden am halben Rad festgebunden sind. Es kreuzt sich, läuft um beide Scheiben und unten zwischen ihnen entlang." },
    pulleys: { name: "Scheiben", note: "Zwei Räder mit Speichen von gleicher Größe. Achte auf die rote Speiche an jeder: Sie drehen sich immer in dieselbe Richtung." }
  },
  controls: { swing: { label: "Wie weit der Hebel schaukelt" } },
  speed: { label: "Schaukelgeschwindigkeit", unit: " pro Minute" },
  readouts: { lev: "Hebel", pul: "Scheiben" },
  how: [
    "Drück einen Knauf nach unten, dann schaukelt das halbe Rad. Ein Riemenende wird auf seinen Rand gewickelt, und das andere Ende wird abgegeben. Beide Scheiben drehen sich. Schaukelt der Hebel zurück, drehen sie sich zurück.",
    "Der Riemen ist ein einziges Band, deshalb legt jeder Teil von ihm dieselbe Strecke zurück. Das halbe Rad ist größer als die Scheiben. Schaukelt der Hebel also ein wenig, schwingen die Scheiben weiter. Beide Scheiben liegen auf derselben Seite der Riemenschlaufe, deshalb drehen sie sich in dieselbe Richtung.",
    "Der Riemen hängt nie durch. Was das eine Ende abgibt, wickelt das andere auf, deshalb behält die Schlaufe dieselbe Länge. Probiere 10° aus, dann 40°, und beobachte, wie die roten Speichen weiter schwingen als der Hebel."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown sagt nicht, wie der Riemen befestigt ist. Hier ist es ein Band, dessen beide Enden nahe am Hebel am halben Rad festgebunden sind, und es haftet auf jeder Scheibe ohne zu rutschen. Bei einer echten Maschine könnte es auch an jedem Scheibenrand festgenagelt sein. Die Größen, das Rückbrett und die Wellen sind erfunden.",
  text: "Gibt man dem Hebel, der am halbkreisförmigen Segment befestigt ist, eine Schwingbewegung, so versetzt das an diesem Segment befestigte Band die beiden Scheiben darunter in eine hin- und hergehende Drehbewegung."
});
