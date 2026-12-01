M507.tr(490, {
  title: "Steuerung eines Schiffs",
  lede: "Ein Handrad dreht eine Trommel, auf die ein Seil gewickelt ist. Das Seil läuft über zwei Leitrollen zum Ende eines langen Hebels am Ruder. Dreht man das Rad, schwenkt der Hebel und mit ihm das Ruder.",
  alt: "Draufsicht auf die Steuerung eines Schiffs. Ein Handrad, von der Kante gesehen, sitzt auf einer Welle mit einer Seiltrommel. Das Seil läuft nach oben und unten zu zwei Leitrollen und dann zum Ende eines langen Hebels, der Ruderpinne, die zum Ruderkopf rechts zeigt.",
  parts: {
    wheel: { name: "Handrad und Welle", note: "Der Rudergänger dreht es. Die Welle trägt die Trommel. Achte auf den roten Griff." },
    barrel: { name: "Trommel", note: "Das Seil ist darauf gewickelt. Dreht man in die eine Richtung, wickelt sich ein Ende auf und das andere ab." },
    rope: { name: "Seil", note: "Ein Seil, dessen beide Enden an der Pinne befestigt sind. Die roten Markierungen darauf zeigen, in welche Richtung es läuft." },
    pulleys: { name: "Leitrollen", note: "Zwei Rollen, die das Seil um die Ecke lenken, damit es die Pinne seitlich ziehen kann." },
    tiller: { name: "Ruderpinne", note: "Ein langer Hebel, fest am oberen Ende des Ruders. Zieht das Seil an seinem Ende, dreht sich das Ruder." }
  },
  controls: { k: { label: "Trommel", options: { "0.6": "Dünn", "1": "Mittel", "1.3": "Dick" } } },
  readouts: { w: "Rad", r: "Ruder" },
  how: [
    "Das Rad dreht die Trommel. Ein Ende des Seils wickelt sich auf die Trommel, und das andere wickelt sich von ihr ab. Das Seil läuft von der Trommel über eine Leitrolle zum Ende der Pinne. Das andere Ende geht über die andere Rolle zur selben Stelle.",
    "Wird also ein Teil des Seils eingezogen, wird der andere um dasselbe Stück nachgelassen. Das gezogene Ende zerrt die Pinne zu seiner Rolle hin, und das Ruder dreht sich. Drehst du das Rad zurück, schwenkt die Pinne zurück.",
    "Eine dicke Trommel zieht bei jeder Umdrehung mehr Seil ein, also schwenkt das Ruder weiter. Probiere Dünn aus, dann Dick, und achte auf die Pinne."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut, die eine Draufsicht ist, also liegt das Modell flach und wird von oben gesehen. Brown zeigt nicht, wie es gehalten wird. Der Boden, die Pfosten unter den Lagern und Rollen, der Ruderschaft und die Speichen des Rades sind erfunden. Das Rad wird hin und her gedreht, wie bei einem Steuerrad auf einem Schiff, also läuft das Seil nie aus. Das Seil gilt als dehnungsfrei.",
  values: { " turn": " Umdrehung" },
  text: "Gewöhnliche Steuervorrichtung. Draufsicht. Auf der Welle des Handrades sitzt eine Trommel, auf die ein Seil gewickelt ist, das um die Leitrollen läuft und dessen entgegengesetzte Enden an der „Pinne“ oder dem Hebel oben am Ruder befestigt sind; durch Drehen des Rades wird ein Ende des Seils aufgewickelt und das andere nachgelassen, und die Pinne wird in die eine oder die andere Richtung bewegt, je nach der Richtung, in der das Rad gedreht wird."
});
