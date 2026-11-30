M507.tr(380, {
  title: "Bohrknarre mit hohler Vorschubschraube",
  lede: "Ein C-förmiger Rahmen hält einen Handbohrer über einer Platte. Die Bohrerwelle läuft mitten durch eine hohle Schraube. Dreht man die Schraube, drückt sie den Bohrer nach unten ins Werkstück.",
  alt: "Ein C-förmiger Metallrahmen. Eine Kurbel oben dreht eine Bohrerwelle, die nach unten durch eine Schraube im oberen Arm führt. Auf der Schraube sitzt ein Flügelgriff. Der Bohrer zeigt nach unten auf eine Platte, die auf dem unteren Arm liegt.",
  parts: {
    frame: { name: "C-förmiger Rahmen", note: "Hält oben die Schraube und unten das Werkstück. Die Platte liegt auf dem unteren Arm." },
    drill: { name: "Kurbel und Bohrer", note: "Die Kurbel dreht die Bohrerwelle, die mitten durch die Schraube nach unten führt. Am roten Band am Bund siehst du, wie sie sich dreht." },
    screw: { name: "Vorschubschraube", note: "Eine hohle Schraube im oberen Arm. Bei jeder Umdrehung wandert sie ein Stück nach unten und drückt den Bohrer mit." },
    plate: { name: "Platte", note: "Das Werkstück. Ein dunkler Fleck oben zeigt das Loch, das gebohrt wird." }
  },
  controls: { feed: { label: "Wie stark der Bohrer beißt", options: { "0.5": "Schwach", "1": "Mittel", "2": "Stark" } } },
  speed: { label: "Kurbeltempo" },
  readouts: { d: "Kurbel", s: "Vorschubschraube", h: "Lochtiefe" },
  how: [
    "Dreh die Kurbel, und die Bohrerwelle dreht sich. Zugleich dreht sich der Flügelgriff langsam. Der Griff dreht die Schraube, und die Schraube wandert durch den oberen Arm nach unten. Der Bohrer sinkt mit, bis er in die Platte schneidet.",
    "Die Welle geht durch die Mitte der Schraube, also liegen Bohrer und Schraube in einer Linie. Die Druckkraft geht gerade die Welle hinunter und verbiegt den Rahmen nicht. Die Schraube dreht sich im Rahmen, und die Welle dreht sich in der Schraube, also drehen sich die beiden verschieden schnell. Ist das Loch durch, dreht sich die Schraube zurück, und eine neue Platte wird eingelegt.",
    "Probiere Schwach, Mittel und Stark. Ein starker Biss lässt die Schraube bei jeder Kurbelumdrehung schneller drehen, also wird das Loch früher tief."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Das Gewinde, der Bund und der Bohrer sind einfach gezeichnet, und alle Größen sind erfunden. Im echten Gebrauch dreht ein Mensch Kurbel und Griff. Hier dreht sich der Griff von selbst im richtigen Tempo passend zur Kurbel. Die Platte liegt still auf dem unteren Arm und wird ersetzt, wenn das Loch durch ist.",
  values: {},
  text: "Tragbare Bohrknarren. Bei 379 liegt die Vorschubschraube dem Bohrer gegenüber, und bei 380 geht die Bohrspindel durch die Mitte der Vorschubschraube."
});
