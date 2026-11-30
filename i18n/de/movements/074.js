M507.tr(74, {
  title: "Kegelrad mit Teilverzahnung",
  lede: "Ein Zahnrad mit Zähnen nur auf einem Teil seines Randes dreht zwei andere Zahnräder nacheinander. Jedes dreht sich eine Weile und wartet dann. Die beiden drehen sich in entgegengesetzte Richtungen, derselbe gleichmäßige Antrieb ergibt also eine Bewegung mit Pausen in beide Richtungen.",
  alt: "Zwei Kegelräder stehen einander auf einer waagerechten Wellenlinie gegenüber, eines links und eines rechts. Darunter sitzt auf einer senkrechten Welle ein Kegelrad mit Zähnen nur auf der Hälfte seines Randes. Seine verzahnte Hälfte greift in das rechte Rad, und seine glatte Hälfte läuft unter dem linken Rad vorbei.",
  parts: {
    drive: { name: "Teilverzahntes Rad", note: "Es dreht sich ständig. Nur ein Teil seines Randes hat Zähne, der Rest ist glatt weggeschnitten. Achte auf den roten Zahn: Er greift als erster ein." },
    left: { name: "Linkes Rad", note: "Dreht sich nur, solange der verzahnte Teil unter ihm vorbeiläuft. In der übrigen Zeit steht es still." },
    right: { name: "Rechtes Rad", note: "Bekommt den verzahnten Teil eine halbe Umdrehung später als das linke Rad. Es dreht sich in die andere Richtung." }
  },
  controls: { k: { label: "Zähne am unteren Rad", options: { third: "Ein Drittel", half: "Die Hälfte", two: "Zwei Drittel" } } },
  readouts: { in: "Antriebsrad", l: "Linkes Rad", r: "Rechtes Rad" },
  how: [
    "Das untere Rad dreht sich gleichmäßig. Nur ein Teil seines Randes hat Zähne. Solange der verzahnte Teil unter dem rechten Rad vorbeiläuft, dreht sich das rechte Rad. Wenn er zum linken Rad weiterwandert, dreht sich das linke, und das rechte bleibt stehen.",
    "Beide seitlichen Räder berühren das untere Rad an gegenüberliegenden Seiten. Dort bewegt sich der Rand unter dem rechten Rad in die eine Richtung und unter dem linken Rad in die andere. Die beiden Räder drehen sich also entgegengesetzt. Ein Rad, das nicht angetrieben wird, wird durch ein wenig Reibung auf seiner Welle festgehalten.",
    "Der erste Zahn trifft das wartende Rad ein wenig vor der Mitte des Eingriffs, und der letzte lässt ein wenig danach los. Jedes Rad dreht sich also etwas länger, als der verzahnte Teil allein vermuten lässt. Probiere Ein Drittel aus, dann Zwei Drittel. Achte darauf, wann beide Räder ruhen und wann sich beide gleichzeitig drehen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Der Ständer, die Größen und die Zähnezahl sind erfunden. Die anderen Zahnanteile sind zum Vergleichen hinzugefügt. Die ruhenden Räder werden durch Reibung auf ihren Wellen gehalten, nicht durch eine Sperre. Ein echtes teilverzahntes Rad hat oft einen gekürzten ersten Zahn oder einen Sperrkranz, damit es sanfter anläuft. Hier setzt der erste Zahn das wartende Rad sofort mit voller Geschwindigkeit in Gang.",
  text: "Eine gleichmäßige aussetzende Drehbewegung in entgegengesetzten Richtungen wird den Kegelrädern A und B mittels des verstümmelten Kegelrades C erteilt."
});
