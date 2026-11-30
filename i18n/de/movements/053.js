M507.tr(53, {
  title: "Wendegetriebe mit Doppelkupplung",
  lede: "Eine Welle dreht sich immer in dieselbe Richtung. Eine gleitende Kupplung lässt sie eine zweite Welle vorwärts oder rückwärts antreiben oder gar nicht.",
  alt: "Ein Kegelrad auf einer senkrechten Welle greift in zwei Kegelräder, die sich auf einer waagerechten Welle gegenüberstehen. Eine Kupplungshülse zwischen ihnen gleitet nach links oder rechts, bewegt von einem Hebel, der an einer Ecke geknickt ist, Winkelhebel genannt.",
  parts: {
    drive: { name: "Antriebsrad", note: "Auf der Antriebswelle, die aufrecht steht. Sie dreht sich immer in dieselbe Richtung." },
    loose: { name: "Losräder", note: "Zwei Zahnräder, die sich gegenüberstehen und sich in entgegengesetzte Richtungen drehen. Sie sind nicht an der Welle befestigt, auf der sie sitzen." },
    clutch: { name: "Doppelkupplung", note: "Eine Hülse mit Zähnen an beiden Enden. Sie kann auf der Welle gleiten, dreht sich aber immer mit ihr." },
    out: { name: "Abtriebswelle", note: "Die Welle, die angetrieben wird. Achte auf die Scheibe an ihrem Ende, um zu sehen, in welche Richtung sie sich dreht." },
    lever: { name: "Schalthebel", note: "Schiebt die Kupplung nach links oder nach rechts." }
  },
  controls: { clutch: { label: "Kupplungsstellung", options: { left: "Linkes Zahnrad", mid: "Leerlauf", right: "Rechtes Zahnrad" } } },
  readouts: { in: "Antriebswelle", out: "Abtriebswelle", st: "Kupplung" },
  how: [
    "Das Antriebsrad berührt beide Seitenräder zugleich, eines links von sich und eines rechts. Das lässt sie sich in entgegengesetzte Richtungen drehen. Aber sie sitzen lose auf ihrer Welle, deshalb dreht sich die Welle selbst noch nicht.",
    "Die Kupplung ist das einzige Teil, das fest mit der Welle verbunden ist. Schiebe sie nach links, und ihre Zähne fassen das linke Zahnrad, sodass sich die Welle mit diesem Zahnrad dreht. Schiebe sie nach rechts, und sie fasst das andere Zahnrad, sodass sich die Welle in die andere Richtung dreht. In der Mitte fasst sie keines, und die Welle wird langsamer und bleibt stehen.",
    "Achte genau darauf, wenn du die Seite wechselst. Die Kupplung wartet, bis die Lücken zu ihren Zähnen passen, dann fällt sie hinein."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeichnete schräge Kupplungszähne; hier werden eckige verwendet, damit beide Seiten gleich greifen. Die Zähnezahl der Zahnräder, die Größen und der Ständer für den Hebel sind erfunden.",
  values: { "Left gear": "Linkes Zahnrad", "Right gear": "Rechtes Zahnrad", "Neutral": "Leerlauf", "Engaging": "Greift ein", "Waiting": "Wartet" },
  text: "Die senkrechte Welle wird mittels der Doppelkupplung und der Kegelräder dazu gebracht, die waagerechte in jeder gewünschten Richtung anzutreiben. Die Zahnräder auf der waagerechten Welle sitzen lose und werden vom dritten Zahnrad in entgegengesetzten Richtungen angetrieben; die Doppelkupplung gleitet auf einer in der waagerechten Welle befestigten Passfeder, die je nach der Seite, auf der sie eingerückt ist, nach rechts oder nach links gedreht wird."
});
