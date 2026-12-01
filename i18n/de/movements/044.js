M507.tr(44, {
  title: "Stufenzahnräder",
  lede: "Jedes Zahnrad besteht aus mehreren dünnen Zahnrädern, die nebeneinander befestigt sind, jedes ein Stück gegen das Nachbarrad verdreht, sodass die Zähne Stufen wie eine Treppe bilden. Wenn ein Zahn auf einem dünnen Zahnrad loslässt, schiebt auf dem nächsten schon ein Zahn, deshalb hat der Schub nie eine Lücke. Starke, ruhige Zahnräder wie diese trieben Schiffsschrauben an.",
  alt: "Zwei breite Zahnräder von der Seite gesehen, eines über dem anderen auf waagerechten Wellen, die zwischen zwei Pfosten gehalten werden. Jedes besteht aus vier dünnen Zahnrädern nebeneinander, bei denen die Zähne jedes Rades ein Stück weiter herum sitzen als beim vorigen. Eine Zahnreihe des oberen Rades ist rot.",
  parts: {
    drive: { name: "Antriebsrad", note: "Das obere Zahnrad. Es besteht aus mehreren dünnen Zahnrädern, die zusammen befestigt sind, jedes um einen Teil eines Zahns gegen das Nachbarrad verdreht." },
    driven: { name: "Abtriebsrad", note: "Das untere Zahnrad. Seine Stufen gehen in die entgegengesetzte Richtung, damit jedes dünne Zahnrad zu dem darüber passt." },
    tooth: { name: "Markierte Zähne", note: "Ein Zahn auf jedem dünnen Zahnrad ist rot bemalt. Achte darauf, wie sie nacheinander die Stelle erreichen, an der sich die Räder treffen." }
  },
  controls: { steps: { label: "Dünne Zahnräder in jedem Zahnrad" } },
  readouts: { in: "Antrieb", out: "Abtrieb" },
  how: [
    "Das obere Zahnrad dreht sich, und seine Zähne schieben das untere Rad in die andere Richtung. Beide Zahnräder sind gleich groß, also drehen sie sich gleich schnell. Ein Minuszeichen in der Anzeige bedeutet die andere Richtung.",
    "Folge den roten Zähnen. Sie erreichen das untere Zahnrad nicht gemeinsam. Der am einen Ende kommt zuerst, dann sein Nachbar, dann der nächste. Jedes dünne Zahnrad übernimmt den Schub kurz nach dem vorigen. So kommt immer ein frischer Zahn an die Stelle, und der Schub bleibt gleichmäßig.",
    "Bei einem einzigen glatten Zahnrad trifft jeder Zahn seinen Partner auf der ganzen Länge auf einmal, mit einem kleinen Stoß. Probiere 1 aus, dann 2, dann 4, und achte darauf, wie die roten Zähne ankommen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut, die vier dünne Zahnräder in jedem Zahnrad zeigt. Die Pfosten, der Sockel, die Größen und die Zähnezahl sind erfunden. Die Wahl von 1 oder 2 dünnen Zahnrädern wurde zum Vergleich hinzugefügt.",
  values: {},
  text: "Eine Art Verzahnung, die verwendet wird, um große Kraft zu übertragen und den Zähnen eine stetige Auflage zu geben. Jedes Rad besteht aus zwei, drei oder mehr getrennten Stirnrädern. Die Zähne sind nicht in einer Linie, sondern in Stufen angeordnet, um eine stetige Auflage zu geben. Dieses System wird manchmal zum Antrieb von Schiffsschrauben verwendet und manchmal, mit einer Zahnstange ähnlicher Art, zum Antrieb der Tische großer eiserner Hobelmaschinen."
});
