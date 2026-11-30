M507.tr(121, {
  title: "Sperrklinke und Sperrrad",
  lede: "Eine Stange geht auf und ab, und ein Sperrrad dreht sich in kleinen Schritten. Ein Finger an der wippenden Scheibe, die Sperrklinke, schiebt die Zähne weiter. Leg die Klinke um, und das Rad dreht sich in die andere Richtung.",
  alt: "Eine große runde Scheibe mit einem Sperrrad auf derselben Mitte. Eine Stange kommt von oben zu einem Stift an der rechten Seite der Scheibe. Ein drehbarer Finger oben an der Scheibe liegt in der Lücke zwischen zwei Zähnen.",
  parts: {
    rod: { name: "Kurbel und Pleuel", note: "Eine kleine Kurbel oben bewegt die Stange auf und ab. Die Stange lässt die große Scheibe hin und her wippen." },
    disc: { name: "Wippende Scheibe", note: "Eine große Scheibe, die lose auf der Welle des Sperrrads sitzt. Sie wippt jedes Mal nur ein kleines Stück und trägt die Sperrklinke." },
    cog: { name: "Sperrrad", note: "Das Rad, das gedreht wird. Seine Zähne sind auf beiden Seiten gleich. Achte auf den roten Zahn, dann siehst du, wohin er wandert." },
    click: { name: "Sperrklinke", note: "Ein Finger an der Scheibe. Bei einem Schwung schiebt sie einen Zahn, beim anderen rutscht sie über die Zähne." }
  },
  controls: { dir: { label: "Klinke eingestellt auf", options: { fwd: "Vorwärts", back: "Rückwärts" } } },
  readouts: { rod: "Stange", cog: "Sperrrad" },
  speed: { label: "Kurbeldrehzahl" },
  how: [
    "Die Kurbel oben bewegt die Stange auf und ab. Die Stange lässt die große Scheibe ein kurzes Stück nach links wippen und dann zurück nach rechts. Die Sperrklinke sitzt fest an der Scheibe und wippt mit.",
    "Bei einem Schwung greift die Klinke die Seite eines Zahns und schiebt das Sperrrad um einen Zahn weiter. Beim anderen Schwung gleitet sie an der anderen Seite des Zahns hoch und fällt in die nächste Lücke. Das Rad steht dabei still, es bewegt sich also in Schritten.",
    "Um das Rad in die andere Richtung zu drehen, legst du die Klinke um. Dann greift sie die andere Seite der Zähne. Probiere Vorwärts aus, dann Rückwärts, und achte auf den roten Zahn. Hobelmaschinen nutzen das, um das Werkstück Stück für Stück vorzuschieben."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt die Stange oben abgeschnitten, darum wurde eine kleine Kurbel ergänzt, die sie bewegt. Das Stangenende ist als einfache Öse gezeichnet. Die Platte, der Sockel, die Stifte, die Maße und die Zahl der Zähne sind erfunden. Die Klinke ist ein gerader Finger statt Browns gebogenem. Während sie umgelegt wird, wartet die Maschine.",
  values: { " tooth": " Zahn", " teeth": " Zähne" },
  text: "Die hin und her gehende geradlinige Bewegung der Stange, die an der Scheibe befestigt ist, erzeugt über die an der Scheibe befestigte Klinke eine unterbrochene Drehbewegung des Zahnrads. Diese Bewegung, die sich durch Umlegen der Klinke umkehren lässt, wird für den Vorschub von Hobelmaschinen und anderen Werkzeugen verwendet."
});
