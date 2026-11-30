M507.tr(34, {
  title: "Hohlrad und Ritzel",
  lede: "Ein kleines Zahnrad dreht sich innerhalb eines großen Rings, der seine Zähne innen hat. Beide drehen sich in dieselbe Richtung. Mehr Zähne berühren sich gleichzeitig, deshalb kann der Antrieb stärker drücken, ohne dass ein Zahn bricht.",
  alt: "Ein großer Ring mit Zähnen an der Innenkante, gehalten von drei Rollen auf einer aufrechten Platte. Ein kleines Zahnrad sitzt innen nahe am linken Rand, seine Zähne greifen in die Zähne des Rings. Ein roter Streifen markiert den Ring.",
  parts: {
    drive: { name: "Ritzel", note: "Das kleine Antriebsrad. In einer echten Maschine würde es ein Motor drehen. Ritzel heißt das kleinere Zahnrad eines Paares." },
    driven: { name: "Großes Rad", note: "Ein Ring mit Zähnen innen oder ein gewöhnliches Zahnrad, wenn du die Auswahl umschaltest. Achte auf den roten Streifen, um zu sehen, in welche Richtung es sich dreht." }
  },
  controls: { kind: { label: "Großes Rad", options: { ring: "Ring mit Innenzähnen", gear: "Rad mit Außenzähnen" } } },
  readouts: { in: "Ritzel", out: "Großes Rad" },
  how: [
    "Das kleine Zahnrad, Ritzel genannt, dreht sich. Seine Zähne schieben die Zähne auf der Innenseite des Rings, sodass sich auch der Ring dreht. Beide drehen sich in dieselbe Richtung. Ein Minuszeichen in der Anzeige würde die andere Richtung bedeuten.",
    "Der Ring schmiegt sich um das Ritzel, deshalb bleiben die beiden Ränder länger dicht beieinander. So berühren sich mehr Zähne gleichzeitig. Jeder Zahn trägt weniger von der Last, deshalb können gleich große Zähne mehr Kraft weitergeben.",
    "Probiere Ring mit Innenzähnen aus, dann Rad mit Außenzähnen. Das Ritzel und das große Rad bleiben gleich groß und gleich schnell, aber das Rad mit Außenzähnen dreht sich in die andere Richtung. Achte auf den roten Streifen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt nur den Ring und das Ritzel. Die Platte, die drei Rollen, die den Ring halten, die Größen und die Zähnezahl sind erfunden. Das Rad mit Außenzähnen wurde hinzugefügt, um die Drehrichtung zu vergleichen.",
  values: {},
  text: "Ein innenverzahntes Stirnrad und Ritzel. Bei gewöhnlichen Stirnrädern (wie in 24 dargestellt) ist die Drehrichtung entgegengesetzt; beim innenverzahnten Rad aber drehen sich beide in derselben Richtung; und bei gleicher Zahnstärke können die Räder eine größere Kraft übertragen, weil mehr Zähne im Eingriff sind."
});
