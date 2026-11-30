M507.tr(24, {
  title: "Stirnräder",
  lede: "Zwei Zahnräder geben die Drehung von einer Welle an die nächste weiter. Die Zähne greifen ineinander, deshalb können sie nicht rutschen. Änderst du die Größe eines Rades, dreht sich die zweite Welle schneller oder langsamer.",
  alt: "Zwei flache Zahnräder nebeneinander, ihre Zähne greifen ineinander. Jedes dreht sich auf einer kurzen Welle, die aus einer senkrechten Platte ragt. Das linke Rad treibt an, und ein roter Streifen markiert das rechte Rad.",
  parts: {
    drive: { name: "Antriebsrad", note: "In einer echten Maschine von einem Motor oder einem Wasserrad gedreht. Es treibt das andere Rad an." },
    driven: { name: "Abtriebsrad", note: "Seine Zähne passen in die Lücken des Antriebsrads. Achte auf den roten Streifen, um seine Umdrehungen zu zählen." }
  },
  controls: { size: { label: "Abtriebsrad", options: { brown: "Etwas größer", same: "Gleich groß", big: "Doppelt so groß", small: "Halb so groß" } } },
  readouts: { in: "Antrieb", out: "Abtrieb" },
  how: [
    "Das linke Rad dreht sich gleichmäßig. Seine Zähne drücken auf die Zähne des rechten Rades, deshalb dreht sich auch dieses. Die beiden Räder drehen sich immer in entgegengesetzte Richtungen. Ein Minuszeichen in der Anzeige bedeutet die andere Richtung.",
    "Jeder Zahn des Antriebsrads schiebt einen Zahn des Abtriebsrads an der Berührungsstelle vorbei. Ein Abtriebsrad mit doppelt so vielen Zähnen braucht also zwei Umdrehungen des Antriebsrads, um sich einmal zu drehen. Es dreht sich halb so schnell, kann aber doppelt so stark drücken.",
    "Probiere Gleich groß aus, dann Doppelt so groß, dann Halb so groß. Achte auf den roten Streifen und zähle, wie oft er herumgeht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt nur die beiden Zahnräder. Die Platte, die die Wellen hält, die Größen und die Zähnezahlen sind erfunden. Die Auswahl der Radgröße wurde hinzugefügt, um zu zeigen, was sie verändert.",
  text: "Stirnräder."
});
