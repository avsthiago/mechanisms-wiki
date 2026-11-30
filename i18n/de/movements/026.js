M507.tr(26, {
  title: "Kronenrad",
  lede: "Ein Kronenrad hat Zähne, die wie die Zacken einer Krone von seiner flachen Seite abstehen. Ein gewöhnliches Zahnrad auf einer senkrechten Welle greift in sie ein. Zusammen leiten sie die Drehung um die Ecke, von einer senkrechten Welle auf eine waagerechte.",
  alt: "Ein großes Rad steht hochkant auf einer waagerechten Welle, mit einem Kranz von Zähnen, die von seiner Fläche abstehen. Ein kleines Zahnrad auf einer senkrechten Welle liegt flach über seiner Oberkante, seine Zähne zwischen den Kronenzähnen.",
  parts: {
    pinion: { name: "Antriebsrad", note: "Ein gewöhnliches Zahnrad, ein Stirnrad, auf einer senkrechten Welle. Es treibt an. Der dunkle Streifen zeigt, wie es sich dreht." },
    crown: { name: "Kronenrad", note: "Ein Rad, dessen Zähne von seiner flachen Seite abstehen. Achte auf den roten Zahn, um seine Umdrehungen zu zählen." },
    shaft: { name: "Abtriebswelle", note: "Fest an der Rückseite des Kronenrads. Sie dreht sich mit dem Rad, im rechten Winkel zur senkrechten Welle." }
  },
  controls: { n: { label: "Größe des Antriebsrads", options: { "8": "Klein", "12": "Mittel", "24": "Groß" } } },
  readouts: { p: "Antriebsrad", c: "Kronenrad" },
  how: [
    "Sieh dir das große Rad von der Seite an. Seine Zähne stehen nicht wie bei den meisten Zahnrädern vom Rand ab. Sie stehen von seiner flachen Seite ab, rundherum. Darum heißt es Kronenrad.",
    "Das kleine Zahnrad liegt flach obenauf. Seine Zähne tauchen nahe der Oberseite des Rades zwischen die Kronenzähne. Jeder Zahn schiebt einen Kronenzahn seitlich, deshalb dreht sich das Kronenrad um einen Zahn weiter. Je weniger Zähne das kleine Rad hat, desto öfter muss es sich für eine Umdrehung des Kronenrads drehen.",
    "Brown warnt, dass die Kronenzähne dünn sein müssen. Sie sind nur an ihrem Fuß gehalten, deshalb kann ein harter Stoß sie verbiegen oder abbrechen. Darum wird dieses Getriebe nur für leichte Arbeit benutzt. Probiere das kleine, das mittlere und das große Rad aus. Alle drei passen zum selben Kronenrad, und das große dreht es am schnellsten."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Größen, die Zähnezahlen und der Ständer, der die Wellen hält, sind erfunden. Brown sagt nicht, welches Rad antreibt; hier ist es das Antriebsrad. Die Auswahl aus drei Radgrößen wurde hinzugefügt, um zu zeigen, dass ein Kronenrad zu allen passt.",
  text: "Das Rad rechts heißt „Kronenrad“; das damit zusammenarbeitende ist ein Stirnrad. Diese Räder werden nicht oft benutzt und sind nur für leichte Arbeit geeignet, da die Zähne des Kronenrads notwendigerweise dünn sein müssen."
});
