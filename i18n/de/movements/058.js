M507.tr(58, {
  title: "Drei Geschwindigkeiten durch Zahnräder",
  lede: "Ein Riemen von einer Trommel kann eine Welle mit drei verschiedenen Geschwindigkeiten drehen oder gar nicht. Du schiebst den Riemen nur seitlich auf eine andere Scheibe. Die Trommel oben dreht sich die ganze Zeit mit derselben Geschwindigkeit.",
  alt: "Eine breite Trommel oben treibt einen Riemen hinunter zu vier schmalen Scheiben nebeneinander. Drei von ihnen sitzen auf Wellen, die ineinander stecken. Jede dieser Wellen trägt ein Zahnrad anderer Größe. Die drei Zahnräder greifen in drei Zahnräder auf einer unteren Welle. Eine Gabel hält den Riemen.",
  parts: {
    drive: { name: "Trommel", note: "Eine breite Trommel auf der oberen Welle, von einer Maschine gedreht. Sie ist breit genug für den Riemen in jeder Stellung." },
    slow: { name: "Hauptwelle", note: "Die dünne Welle in der Mitte der anderen. Ihre Scheibe sitzt neben der losen, und das kleinste Zahnrad sitzt an ihrem fernen Ende." },
    mid: { name: "Innenrohr", note: "Ein Rohr, das sich auf der Hauptwelle dreht. Es trägt die zweite Scheibe und ein mittelgroßes Zahnrad." },
    fast: { name: "Außenrohr", note: "Ein kürzeres Rohr, das sich auf dem Innenrohr dreht. Es trägt die Endscheibe und das größte Zahnrad, neben den Scheiben." },
    out: { name: "Untere Welle", note: "Trägt drei Zahnräder, die in die drei oberen Zahnräder greifen. Ihre Geschwindigkeit hängt davon ab, auf welcher Scheibe der Riemen liegt." },
    belt: { name: "Riemen, Gabel und Losscheibe", note: "Die Gabel schiebt den Riemen von Scheibe zu Scheibe. Die Losscheibe ist nicht an ihrer Welle befestigt. Liegt der Riemen darauf, dreht sie sich allein." }
  },
  controls: { band: { label: "Riemen auf", options: { loose: "Lose", slow: "Langsam", mid: "Mittel", fast: "Schnell" } } },
  readouts: { d: "Trommel", l: "Untere Welle" },
  how: [
    "Der Riemen läuft von der Trommel hinunter zu einer von vier Scheiben. Nur die Scheibe unter dem Riemen wird herumgezogen. Die Gabel schiebt den Riemen von einer Scheibe zur nächsten, während sich die Trommel weiterdreht.",
    "Drei der Scheiben sitzen auf Wellen, die ineinander stecken, sodass sich jede für sich drehen kann. Jede dieser Wellen hat an ihrem anderen Ende ein Zahnrad anderer Größe. Ein kleines Zahnrad dreht ein großes unteres Zahnrad langsam. Ein großes Zahnrad dreht ein kleines unteres schnell.",
    "Alle drei Zahnradpaare sind immer im Eingriff. Wenn also ein Paar die untere Welle antreibt, dreht die untere Welle auch die beiden anderen oberen Wellen, jede mit ihrer eigenen Geschwindigkeit. Probiere Langsam aus, dann Mittel, dann Schnell, und achte auf die untere Welle. Ein Minuszeichen bedeutet, dass sie sich in die andere Richtung dreht als die Trommel."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung und Beschreibung nachgebaut. Die Größen, die Zähnezahlen, die Lager und das Gestell sind erfunden. Brown zeigt nicht, wie der Riemen bewegt wird, deshalb wurde die gleitende Gabel hinzugefügt. Er sagt nicht, worauf sich die Losscheibe dreht; hier dreht sie sich frei auf dem Ende der Hauptwelle.",
  values: {},
  text: "Zur Übertragung von drei verschiedenen Geschwindigkeiten durch Zahnräder. Der untere Teil des Riemens ist auf einer Losscheibe gezeigt. Die nächste Scheibe ist auf der Hauptwelle befestigt, an deren anderem Ende ein kleines Stirnrad befestigt ist. Die nächste Scheibe ist auf einer Hohlwelle befestigt, die auf der Hauptwelle läuft, und an ihr ist ein zweites Stirnrad befestigt, größer als das erste. Die vierte und letzte Scheibe links ist auf einer anderen Hohlwelle befestigt, die lose auf der zuletzt genannten läuft, und an deren anderem Ende ist das noch größere Stirnrad befestigt, das der Scheibe am nächsten liegt. Wenn der Riemen von einer Scheibe zur anderen geführt wird, überträgt er der Welle darunter drei verschiedene Geschwindigkeiten."
});
