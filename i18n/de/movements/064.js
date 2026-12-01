M507.tr(64, {
  title: "Springende Kurvenscheibe",
  lede: "Ein Schneckenrad dreht sich langsam und gleichmäßig, aber die Kurvenscheibe davor steht still und springt dann vor. Ein Stift und eine Hohlwelle, deren Ende zur Hälfte weggeschnitten ist, lassen die Scheibe dem Rad vorauslaufen. So entsteht aus einem langsamen, gleichmäßigen Antrieb eine schnelle, plötzliche Bewegung.",
  alt: "Ein gezahntes Rad steht aufrecht, unter ihm eine Schnecke auf einer waagerechten Welle. Vor dem Rad sitzt eine rote Kurvenscheibe in der Form eines D. Ein langer gelber Hebel liegt über der Kurvenscheibe, und eine geschwungene Blattfeder darüber drückt den Hebel auf sie hinunter.",
  parts: {
    worm: { name: "Schnecke", note: "Eine Schraube auf der Antriebswelle, auch Schnecke ohne Ende genannt. Jede Umdrehung bringt das Rad um einen Zahn weiter." },
    wheel: { name: "Schneckenrad", note: "Dreht sich langsam und bleibt nie stehen. Seine Welle trägt vorn einen kurzen Stift. Dieser Stift schiebt die Kurvenscheibe." },
    sleeve: { name: "Hohlwelle", note: "Ein Rohr, das sich lose auf der Welle des Rades dreht. Die Hälfte seines vorderen Endes ist weggeschnitten, der Stift hat also eine halbe Umdrehung Spielraum." },
    cam: { name: "Kurvenscheibe", note: "Auf der Hohlwelle befestigt. Ihr Rand steigt auf der einen Seite langsam an und fällt auf der anderen senkrecht ab. Sieh zu, wie sie springt." },
    lever: { name: "Hebel", note: "Dreht sich an seinem linken Ende auf einem Stift. Sein Rädchen, eine Rolle, läuft auf dem Rand der Kurvenscheibe." },
    spring: { name: "Feder", note: "Ein flacher Streifen aus federndem Stahl, an seinem linken Ende befestigt. Er drückt den Hebel auf die Kurvenscheibe." }
  },
  speed: { label: "Schnecke", unit: " U/min" },
  readouts: { wheel: "Rad", cam: "Kurvenscheibe", jumps: "Sprünge" },
  how: [
    "Die Schnecke dreht das Rad langsam, und die Welle des Rades dreht sich mit. Ein Stift an dieser Welle schiebt den Rand der Hohlwelle, also kriecht auch die Kurvenscheibe voran. Dabei hebt sie die Rolle an und biegt die Feder.",
    "Kurz hinter dem höchsten Punkt erreicht die Rolle die gerade Seite der Kurvenscheibe. Jetzt schiebt die Feder die Kurvenscheibe nach vorn, statt sie zurückzuhalten. Die Kurvenscheibe springt von selbst fast eine halbe Umdrehung weit, viel schneller als der Stift. Dann wartet sie still, bis der Stift sie einholt und wieder schiebt.",
    "Der Schnitt in der Hohlwelle gibt der Kurvenscheibe Raum, voranzulaufen. Verlangsame die Drehzahl ganz und sieh zu, wie sich bei jedem Sprung der Abstand zwischen dem Stift und der Schnittkante öffnet."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Platte, die Lager, der Block, der die Feder hält, die Größen und die Zähnezahl sind erfunden. Der Umriss der Kurvenscheibe folgt der Zeichnung. Hebel und Rolle gelten als gewichtslos, und die Kurvenscheibe kommt nach ihrem Sprung durch ein wenig erfundene Reibung zur Ruhe.",
  text: "Eine weitere Anordnung der springenden Bewegung. Die Bewegung wird dem Schneckenrad B durch eine Schnecke oder Schraube ohne Ende unten mitgeteilt, die auf der Antriebswelle befestigt ist. Auf der Welle, die das Schneckenrad trägt, läuft eine weitere Hohlwelle, auf der die Kurvenscheibe A befestigt ist. Ein kurzes Stück dieser Hohlwelle ist zur Hälfte weggeschnitten. Ein in der Welle des Schneckenrades befestigter Stift dreht die Hohlwelle und die Kurvenscheibe, wobei die Feder, die auf die Kurvenscheibe drückt, die Hohlwelle gegen den Stift zurückhält, bis er ein wenig weiter gelangt ist, als in der Abbildung gezeigt, worauf, da sich die Richtung des Druckes durch die eigentümliche Form der Kurvenscheibe ändert, diese plötzlich unabhängig vom Schneckenrad herabfällt und in Ruhe bleibt, bis der Stift sie einholt, worauf sich dasselbe Spiel wiederholt."
});
