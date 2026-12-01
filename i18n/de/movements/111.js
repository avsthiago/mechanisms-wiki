M507.tr(111, {
  title: "Differenzialschraube",
  lede: "Eine hohle Schraube dreht sich in einer festen Mutter. Eine dünnere Schraube mit feineren Gewindegängen sitzt darin und kann sich nicht drehen. Der Block am unteren Ende der dünnen Schraube kriecht bei jeder Umdrehung des Griffs um einen winzigen Schritt nach unten. Das ergibt eine sehr feine und sehr kräftige Bewegung, wie bei einer Messschraube.",
  alt: "Eine senkrechte dicke Schraube mit einem Kreuzgriff oben dreht sich in einer festen Mutter. Eine dünnere Schraube mit feineren Gewindegängen kommt aus ihrem unteren Ende und trägt einen roten Block, der neben einem senkrechten Pfosten gehalten wird.",
  parts: {
    handle: { name: "Griff", note: "Ein Kreuzstab mit Knöpfen, an der hohlen Schraube befestigt. Dreh ihn, und die hohle Schraube dreht sich mit." },
    outer: { name: "Hohlschraube", note: "Eine dicke Schraube mit einem Loch in der Mitte. Ihr Außengewinde läuft in der festen Mutter, deshalb wandert sie beim Drehen nach unten. Die dünnere Schraube sitzt in ihr." },
    inner: { name: "Innere Schraube", note: "Eine dünnere Schraube in der hohlen. Sie kann sich nicht drehen und wird deshalb von der Hohlschraube mitgenommen, gleitet aber auch ein wenig durch sie zurück." },
    die: { name: "Gesenk", note: "Der Block am Ende der inneren Schraube. Er gleitet an einem senkrechten Pfosten entlang, damit er sich nicht drehen kann. Achte darauf, wie wenig er sich bewegt." }
  },
  controls: { inner: { label: "Inneres Gewinde", options: { "11": "Fast gleich", "10": "Ähnlich", "8": "Unterschiedlich", "6": "Weit auseinander" } } },
  readouts: { t: "Griff", o: "Hohlschraube", d: "Gesenk" },
  how: [
    "Dreh den Griff. Die Hohlschraube dreht sich in der festen Mutter und wandert nach unten, einen Gewindeschritt bei jeder Umdrehung. Die dünne Schraube darin kann sich nicht drehen, deshalb wird sie mitgetragen.",
    "Aber die dünne Schraube ist in die hohle eingeschraubt. Wenn sich die Hohlschraube dreht, wird die dünne Schraube durch sie rückwärts gewunden, um einen Schritt ihres eigenen feineren Gewindes bei jeder Umdrehung. Das Gesenk geht um den großen Schritt nach unten, dann um den kleinen Schritt wieder nach oben. Was übrig bleibt, ist der Unterschied, und der ist winzig.",
    "Eine winzige Bewegung bei einer vollen Umdrehung des Griffs heißt, dass der Griff sehr stark drücken kann. Probiere Fast gleich aus, dann Weit auseinander. Achte auf das Gesenk und seine Anzeige."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Mutter und ihr Pfosten, der Sockel, die Führung für das Gesenk, der Griff, die Maße und die Gewindeabstände sind erfunden. Beide Gewinde laufen in dieselbe Richtung, denn so ist die Bewegung der Unterschied der beiden Schritte. Der Griff dreht sich in eine Richtung und zurück, damit der Weg im Bild bleibt. Das Gewinde innen in der Hohlschraube ist weggelassen, und der Teil der dünnen Schraube in der hohlen ist verdeckt. Die vier inneren Gewinde wurden zum Vergleich hinzugefügt.",
  values: { " turns": " Umdrehungen" },
  text: "Messschraube. Mit dieser Vorrichtung lässt sich große Kraft erzielen. Die Gewinde haben unterschiedliche Steigung und laufen in verschiedene Richtungen. Folglich würde ein Gesenk oder eine Mutter, die auf die innere, kleinere Schraube passt, bei jeder Umdrehung der äußeren Hohlschraube in ihrer Mutter nur die Länge des Unterschieds der Steigungen zurücklegen."
});
