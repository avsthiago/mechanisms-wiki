M507.tr(390, {
  title: "Hebel, zwei Riemen und Gesperre",
  lede: "Ein Hebel wiegt ein halbes Rad hin und her. Zwei runde Riemen tragen das Wiegen hinunter zu zwei kleinen Rollen. Über zwei Gesperre drehen beide Hübe ein Schwungrad in dieselbe Richtung, sodass aus dem Wiegen ein gleichmäßiges Drehen wird.",
  alt: "Ein waagerechter Hebel auf einem mittleren Drehpunkt, mit einem halben Rad darunter. Zwei runde Riemen laufen vom halben Rad hinunter zu zwei kleinen Rollen auf der Welle eines großen Speichen-Schwungrads. Ein Riemen läuft gerade, der andere gekreuzt. Ein kleines gezahntes Sperrrad mit einer Sperrklinke sitzt vor den Rollen.",
  parts: {
    lever: { name: "Hebel und halbes Rad", note: "Wiegt auf dem Drehpunkt in der Mitte des Hebels. Die Riemen sind an den Enden des halben Rades festgebunden." },
    belts: { name: "Runde Riemen", note: "Der vordere Riemen läuft gerade, also dreht sich seine Rolle in dieselbe Richtung wie das halbe Rad. Der hintere Riemen ist gekreuzt, also dreht sich seine Rolle in die andere Richtung." },
    pulleys: { name: "Rollen und Sperrklinken", note: "Zwei Rollen, lose auf der Welle, jede mit einem kleinen Haken, einer Sperrklinke. Sie wiegen nur hin und her." },
    shaft: { name: "Schwungrad und Sperrräder", note: "Das Schwungrad und die zwei gezahnten Sperrräder sind auf der Welle befestigt. Achte auf die rote Speiche: Sie dreht sich immer in dieselbe Richtung." }
  },
  controls: { fly: { label: "Schwungrad", options: { heavy: "Schwer", light: "Leicht" } } },
  speed: { label: "Wiegetempo", unit: " pro Minute" },
  readouts: { lev: "Hebel", fw: "Schwungrad", dr: "Schiebt" },
  how: [
    "Drück ein Ende des Hebels nach unten, und das halbe Rad wiegt. Die Riemen sind an seinen Enden festgebunden, also wird eine Seite jedes Riemens eingezogen und die andere freigegeben. Beide Rollen drehen sich, aber in entgegengesetzte Richtungen, weil ein Riemen gekreuzt ist.",
    "Jede Rolle trägt eine Sperrklinke, die auf einem gezahnten Sperrrad ruht, das an der Welle befestigt ist. Dreht sich ihre Rolle im Uhrzeigersinn, schiebt die Klinke einen Zahn und dreht die Welle. Dreht sie zurück, rutscht die Klinke nur über die Zähne. Bei jedem Hub dreht sich eine der beiden Rollen im Uhrzeigersinn, also wird die Welle in beide Richtungen geschoben, in die der Hebel geht.",
    "Zwischen den Schüben hält das Schwungrad die Welle von selbst in Gang. Probiere Schwer aus, dann Leicht, und schau auf das Tempo des Schwungrads. Ein leichtes wird zwischen den Hüben langsamer, ein schweres merkt es kaum."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Rückplatte, die Drehstifte, die Größen und die Zahl der Sperrzähne sind erfunden. Das zweite Sperrrad und seine Klinke sitzen hinter der hinteren Rolle, von vorn nicht zu sehen. Die Riemen sind hier runde Schnüre und rutschen nicht. Das Schwungrad wird zwischen den Schüben durch Reibung etwas langsamer.",
  values: { "front": "vorn", "back": "hinten", "neither": "keine" },
  text: "Vorrichtung zur Umwandlung einer schwingenden Bewegung in eine Drehbewegung. Das halbkreisförmige Stück A ist an einem Hebel befestigt, der auf einem Drehpunkt a arbeitet, und an ihm sind die Enden zweier Bänder C und D befestigt, die um zwei Rollen laufen, die lose auf der Welle des Schwungrads B sitzen. Das Band C ist offen und das Band D gekreuzt. An den Rollen sind Sperrklinken befestigt, die in zwei Sperrräder greifen, welche fest auf der Schwungradwelle sitzen. Eine Sperrklinke wirkt auf ihr Sperrrad, wenn sich das Stück A in die eine Richtung dreht, und die andere, wenn sich das genannte Stück in die andere Richtung dreht, und so wird eine fortlaufende Drehbewegung der Welle erzielt."
});
