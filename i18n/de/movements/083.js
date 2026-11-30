M507.tr(83, {
  title: "Zahnbögen auf einer Wippwelle",
  lede: "Eine Stange gleitet hin und her und wippt eine Welle. Zwei Zahnbögen auf der Welle schieben abwechselnd ein flaches gezahntes Rad. So dreht sich das Rad in eine Richtung, mit nur kurzen Pausen.",
  alt: "Ein Rad liegt flach, mit einem Kranz schräger Zähne auf seiner Oberseite. Darüber läuft eine Welle von vorn nach hinten. Ein Zahnbogen hängt an der Welle vor dem Rad und einer hinter dem Rad. Ein kurzer Hebel steht am vorderen Ende der Welle nach oben, und eine schräge Stange verbindet ihn mit einer Führung rechts.",
  parts: {
    rod: { name: "Gleitstange", note: "Gleitet hin und her durch eine Führung, die sich auf einem Stift neigen kann. Sie wippt den Hebel am vorderen Ende der Welle." },
    wheel: { name: "Sperrrad", note: "Ein flaches Rad mit schrägen Zähnen auf seiner Oberseite, ein Sperrrad. Achte auf den roten Streifen: Er dreht sich immer nur in eine Richtung." },
    arcs: { name: "Zahnbögen", note: "Zwei Bögen mit schrägen Zähnen, einer über der Vorderseite des Rades und einer über der Rückseite. Ihre Zähne neigen sich in entgegengesetzte Richtungen. Der, der gerade schiebt, wird rot." },
    shaft: { name: "Wippwelle", note: "Wippt hin und her und trägt den Hebel und eine Halterung für jeden Bogen. Jeder Bogen kann in seiner Halterung auf und ab gleiten." },
    springs: { name: "Federn", note: "Drücken jeden Bogen auf das Rad. Sie lassen einen Bogen steigen, wenn er über die Zähne zurückgleitet." }
  },
  controls: { stroke: { label: "Weg der Stange", presets: { "2": "Winzig", "8": "Kurz", "26": "Lang" } } },
  speed: { label: "Geschwindigkeit der Stange", unit: " pro Minute" },
  readouts: { in: "Stange", out: "Rad" },
  how: [
    "Die Stange gleitet und wippt die Welle hin und her. Beide Bögen schwingen mit, ihre untersten Zähne bewegen sich also über dem Rad nach links und rechts. Der vordere Bogen sitzt über dem vorderen Rand des Rades und der hintere über dem hinteren Rand.",
    "Wenn die Bögen nach rechts schwingen, fassen die Zähne des vorderen Bogens die Zähne des Rades und schieben den vorderen Rand nach rechts. Wenn sie nach links schwingen, fasst der hintere Bogen und schiebt den hinteren Rand nach links. Beide Schübe drehen das Rad in dieselbe Richtung. Der Bogen, der nicht schiebt, reitet über die schrägen Zähne hinauf, und seine Federn drücken ihn wieder nach unten.",
    "Achte darauf, welcher Bogen rot wird, und sieh zu, wie sich der andere hebt. Probiere Winzig aus. Die Bögen schwingen weniger als einen Zahn weit, also fassen sie nie einen neuen Zahn, und das Rad bleibt stehen. Probiere dann Kurz und Lang aus und vergleiche, wie weit sich das Rad dreht."
  ],
  note: "Dieses Modell ist nach Browns Beschreibung und Zeichnung nachgebaut. Brown zeichnet nur den vorderen Bogen, der hintere ist so hinzugefügt, wie er ihn beschreibt. Das Gestell über dem Rad, die Führung für die Stange, die Halterungen, die jeden Bogen steigen lassen, die Federn, die Zähnezahl und alle Größen sind erfunden. Ein Bogen schwingt im Kreis, während die Zähne des Rades flach liegen, die beiden Zahnreihen können also nicht perfekt zusammenpassen. Die Zähne des Bogens wurden etwas schmaler, etwas kürzer und mit etwas größerem Abstand gemacht, damit jeder Bogen ganz in die Zähne fällt, bevor er schiebt. Ein echtes Rad würde zwischen den Stößen ein wenig weiterlaufen. Hier bleibt es sofort stehen.",
  values: { " turns": " Umdrehungen" },
  text: "Eine nahezu stetige Drehbewegung wird dem Rad D durch zwei Sperrzahnbögen C erteilt, von denen einer auf jeder Seite des Sperrrades D arbeitet. Diese Bögen (von denen nur einer gezeigt ist) sitzen fest auf derselben Wippwelle B und haben ihre Zähne entgegengesetzt gestellt. Die Wippwelle wird durch eine hin- und hergehende geradlinige Bewegung der Stange A betätigt. Die Bögen sollten mit Federn versehen sein, damit jeder sich heben kann, um seine Zähne in der einen Bewegungsrichtung über die des Rades gleiten zu lassen."
});
