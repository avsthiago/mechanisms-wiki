M507.tr(379, {
  title: "Bohrknarre",
  lede: "Ein C-förmiger Rahmen hält einen Handbohrer über einer Platte. Eine Kurbel dreht den Bohrer, und eine Schraube darunter drückt die Platte nach oben dagegen. So bohrt man ein Loch, wo kein Platz für eine Bohrmaschine ist.",
  alt: "Ein C-förmiger Metallrahmen. Oben dreht eine Kurbel einen Bohrer, der nach unten zeigt. Darunter ruht eine Platte auf dem Ende einer Schraube, die durch den unteren Arm nach unten zu einem Flügelgriff führt. Der Bohrer schneidet ein Loch in die Platte.",
  parts: {
    frame: { name: "C-förmiger Rahmen", note: "Hält oben den Bohrer und unten die Schraube. Das Werkstück sitzt in der Lücke dazwischen." },
    drill: { name: "Kurbel und Bohrer", note: "Die Kurbel dreht den Bohrer. Am roten Band am Bohrer siehst du, wie er sich dreht." },
    screw: { name: "Vorschubschraube", note: "Dreht sich im unteren Arm und steigt bei jeder Umdrehung ein Stück. Sie hebt die Platte an den Bohrer." },
    plate: { name: "Platte", note: "Das Werkstück. Ein dunkler Fleck oben zeigt das Loch, das gebohrt wird." }
  },
  controls: { feed: { label: "Wie stark der Bohrer beißt", options: { "0.5": "Schwach", "1": "Mittel", "2": "Stark" } } },
  speed: { label: "Kurbeltempo" },
  readouts: { d: "Kurbel", s: "Vorschubschraube", h: "Lochtiefe" },
  how: [
    "Dreh die Kurbel, und der Bohrer dreht sich. Die Schraube unten dreht sich langsam und hebt die Platte. Berührt die Platte den drehenden Bohrer, beginnt er ein Loch zu schneiden.",
    "Die Schraube schiebt. Eine Umdrehung der Schraube bewegt die Platte um ein kleines, festes Stück, also schneidet der Bohrer jedes Mal um denselben kleinen Betrag tiefer. Darum kann der Bohrer sehr stark drücken, ohne zu rutschen. Ist das Loch durch, dreht sich die Schraube zurück, und eine neue Platte wird eingespannt.",
    "Probiere Schwach, Mittel und Stark. Ein starker Biss heißt, die Schraube dreht sich bei jeder Kurbelumdrehung schneller, also wird das Loch früher tief."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Rahmen, Platte, Gewinde und Bohrer sind einfach gezeichnet, und alle Größen sind erfunden. Im echten Gebrauch dreht ein Mensch Kurbel und Schraube von Hand. Hier dreht sich die Schraube von selbst im richtigen Tempo passend zur Kurbel. Die Platte bleibt am Ende der Schraube still und wird ersetzt, wenn das Loch durch ist.",
  values: {},
  text: "Tragbare Bohrknarren. Bei 379 liegt die Vorschubschraube dem Bohrer gegenüber, und bei 380 geht die Bohrspindel durch die Mitte der Vorschubschraube."
});
