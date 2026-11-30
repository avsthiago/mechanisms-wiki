M507.tr(375, {
  title: "Kollergang",
  lede: "Zwei schwere Steinräder rollen rundherum in einer flachen Wanne. Sie zerquetschen oder zermahlen, was in der Wanne liegt. Eine waagerechte Welle dreht über Kegelräder eine senkrechte Welle, und die senkrechte Welle trägt die Räder.",
  alt: "Ein quadratisches Gestell steht über einer runden Wanne. Eine senkrechte Welle im Gestell trägt eine waagerechte Achse mit einem schweren Rad an jedem Ende. Die Räder stehen in der Wanne. Oben greift ein großes flaches Kegelrad auf der senkrechten Welle in ein kleineres auf einer waagerechten Welle.",
  parts: {
    drive: { name: "Kegelräder und Wellen", note: "Die waagerechte Welle dreht die senkrechte über zwei Kegelräder. Die senkrechte Welle dreht sich langsamer als die waagerechte. Achte auf den roten Zeiger am Ende der waagerechten Welle." },
    runner: { name: "Läufer", note: "Die zwei schweren Räder. Jedes rollt in der Wanne und dreht sich auch um die senkrechte Welle. Der rote Streifen auf jedem zeigt, wie schnell es sich dreht." },
    axle: { name: "Achse und Nabe", note: "Ein waagerechter Balken durch einen Block auf der senkrechten Welle. Auf jedem Ende dreht sich ein Rad frei." },
    pan: { name: "Wanne", note: "Die runde Rinne, in der die Räder rollen. Sie bleibt still. Das Mahlgut liegt auf ihrem Boden." }
  },
  controls: { slide: { label: "Achse zur Seite schieben", presets: { "-14": "Rechtes Rad nach innen", "-3.75": "Gleiche Wege", "0": "Wie gezeichnet", "14": "Linkes Rad nach innen" } } },
  speed: { label: "Tempo der waagerechten Welle" },
  readouts: { l: "Linkes Rad", r: "Rechtes Rad", s: "Antriebswelle" },
  how: [
    "Die waagerechte Welle oben dreht das große flache Rad. Das große Rad sitzt auf der senkrechten Welle und trägt so die Achse rundherum. Die Räder an den Enden der Achse rollen im Kreis um die Wanne.",
    "Das große Rad hat doppelt so viele Zähne wie das kleine, also dreht sich die senkrechte Welle einmal bei zwei Umdrehungen der waagerechten. Jedes Rad rollt ohne zu gleiten, also hat ein Rad, das weiter von der Welle entfernt ist, einen längeren Weg und dreht sich schneller. Sieh dir die roten Streifen an.",
    "Probiere, die Achse zu verschieben. Wähle Rechtes Rad nach innen, dann Linkes Rad nach innen, und schau, welches Rad sich schneller dreht. Die zwei Räder sind verschieden weit von der Welle entfernt, also drehen sie sich verschieden schnell."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Räder sind in etwas verschiedenem Abstand von der Welle gezeichnet, und das ist beibehalten. Das Gestell, die Form der Wanne, die Lager und die Größen sind erfunden. Die waagerechte Welle bekommt einen Zeiger, damit du sie drehen siehst. Die Wanne ist leer. In einer echten Mühle reiben die Räder auch seitlich am Mahlgut, denn der Außenrand jedes Rades hat einen längeren Weg als der Innenrand.",
  values: {},
  text: "Ein Paar Kollerläufer oder Mahlräder zum Zerquetschen oder Mahlen. Die Achsen sind mit einer senkrechten Welle verbunden, und die Räder oder Läufer laufen in einer ringförmigen Wanne oder Rinne."
});
