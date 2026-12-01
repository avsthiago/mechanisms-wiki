M507.tr(41, {
  title: "Schrägzahnräder",
  lede: "Zwei Zahnräder mit schräg geschnittenen Zähnen geben die Drehung von einer Welle an die nächste weiter. Jeder Zahn gleitet nach und nach in seinen Partner, statt auf einmal. So laufen sie ruhiger und leiser als Zahnräder mit geraden Zähnen.",
  alt: "Zwei gleiche Zahnräder von der Seite gesehen, eines über dem anderen auf waagerechten Wellen, die zwischen zwei Pfosten gehalten werden. Ihre Zähne laufen schräg über die Ränder und greifen ineinander, wo sich die Räder treffen. Ein Zahn des oberen Rades ist rot.",
  parts: {
    drive: { name: "Antriebsrad", note: "Das obere Zahnrad. Seine Zähne laufen schräg über den Rand, wie ein Stück Schraubengewinde." },
    driven: { name: "Abtriebsrad", note: "Das untere Zahnrad. Seine Zähne neigen sich in die entgegengesetzte Richtung, damit sie dort zu den oberen Zähnen passen, wo sich die beiden treffen." },
    tooth: { name: "Markierter Zahn", note: "Ein rot bemalter Zahn. Achte darauf, wie er durch die Stelle geht, an der sich die Zahnräder treffen." }
  },
  controls: { teeth: { label: "Zähne", options: { slant: "Schräg", straight: "Gerade" } } },
  readouts: { in: "Antrieb", out: "Abtrieb" },
  how: [
    "Das obere Zahnrad dreht sich, und seine Zähne schieben das untere Rad in die andere Richtung. Beide Zahnräder sind gleich groß, also drehen sie sich gleich schnell. Ein Minuszeichen in der Anzeige bedeutet die andere Richtung.",
    "Sieh dir an, wo sich die Zahnräder treffen. Ein schräger Zahn berührt seinen Partner zuerst an einem Ende. Die Berührungsstelle gleitet dann am Zahn entlang zum anderen Ende. Bevor dieser Zahn loslässt, hat der nächste schon begonnen. So trägt immer ein Zahn den Schub. Solche Zahnräder heißen Schrägzahnräder. Die Schräge hat ihren Preis: Sie drückt jedes Rad auch seitlich an der Welle entlang, deshalb müssen die Wellen fest gehalten werden.",
    "Ein gerader Zahn trifft seinen Partner auf der ganzen Länge auf einmal, mit einem kleinen Stoß. Probiere Gerade aus, dann Schräg, und achte darauf, wie der rote Zahn durch die Stelle geht, an der sich die Räder treffen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt nur die beiden Zahnräder auf ihren Wellen. Die Pfosten, der Sockel, die Größen, die Stärke der Schräge und die Zähnezahl sind erfunden. Brown zeichnet beide Zahnräder mit Zähnen, die sich in dieselbe Richtung neigen, aber sie müssen sich in entgegengesetzte Richtungen neigen, um zu passen, und so zeigt es das Modell. Die geraden Zähne wurden zum Vergleich hinzugefügt.",
  values: {},
  text: "Drehbewegung in Drehbewegung umgewandelt. Die Zähne dieser Räder geben, weil sie schräg sind, eine stetigere Auflage als gewöhnliche Stirnräder."
});
