M507.tr(55, {
  title: "Zwei Geschwindigkeiten von einem Ritzel",
  lede: "Ein kleines Zahnrad dreht zwei größere Zahnräder, die dieselbe Mitte teilen. Das eine dreht sich in die eine Richtung, das andere in die andere, und jedes mit eigener Geschwindigkeit. So kann ein Antrieb zwei Geschwindigkeiten zugleich liefern.",
  alt: "Ein großer Ring mit Zähnen an seiner Innenkante. In seiner Mitte sitzt ein gewöhnliches Zahnrad auf derselben Achse. Ein kleines Zahnrad sitzt links zwischen ihnen, seine Zähne greifen in beide. Ein dunkler Streifen markiert das mittlere Zahnrad und ein roter Streifen den Ring.",
  parts: {
    drive: { name: "Ritzel", note: "Das kleine Antriebsrad. Es bleibt an einem Ort und berührt beide anderen Zahnräder zugleich." },
    driven: { name: "Inneres Zahnrad", note: "Ein gewöhnliches Zahnrad in der Mitte, geschoben von der Außenseite des Ritzels. Achte auf den dunklen Streifen. Es dreht sich in die entgegengesetzte Richtung wie das Ritzel." },
    ring: { name: "Ring", note: "Ein großer Ring mit seinen Zähnen innen, geschoben von der anderen Seite des Ritzels. Achte auf den roten Streifen. Er dreht sich in dieselbe Richtung wie das Ritzel, aber langsam." }
  },
  controls: { size: { label: "Inneres Zahnrad", options: { small: "Klein", mid: "Mittel", big: "Groß" } } },
  readouts: { in: "Ritzel", a: "Inneres Zahnrad", c: "Ring" },
  how: [
    "Das kleine Zahnrad, Ritzel genannt, dreht sich gleichmäßig. Seine Zähne erreichen auf der einen Seite das innere Zahnrad und auf der anderen den Ring. Beide beginnen sich zu drehen, aber in entgegengesetzte Richtungen. Ein Minuszeichen in der Anzeige bedeutet die andere Richtung.",
    "Das innere Zahnrad berührt die Außenseite des Ritzels, deshalb dreht es sich dagegen, wie zwei beliebige Zahnräder nebeneinander. Der Ring legt sich um das Ritzel, deshalb wird er in dieselbe Richtung mitgenommen. Der Ring hat viel mehr Zähne als das innere Zahnrad, deshalb dreht er sich viel langsamer.",
    "Probiere Klein aus, dann Mittel, dann Groß. Der Ring bleibt gleich und dreht sich fast gleich schnell. Das innere Zahnrad wird beim Größerwerden stark langsamer. Achte auf die beiden Streifen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt nur die drei Zahnräder. Die Platte, der Pfosten, der das Ritzel hält, die Speichen des Rings und seine hohle Welle, die Größen und die Zähnezahl sind erfunden. Die Wahl der Größe des inneren Zahnrads wurde hinzugefügt, um zu zeigen, wie sie die Geschwindigkeiten bestimmt.",
  values: {},
  text: "Verschiedene Geschwindigkeit, die zwei Zahnrädern, A und C, auf derselben Welle durch das Ritzel D gegeben wird."
});
