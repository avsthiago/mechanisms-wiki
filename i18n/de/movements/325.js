M507.tr(325, {
  title: "Parallellineal mit Schwingarmen",
  lede: "Zwei Lineale sind durch zwei gleich lange Arme verbunden, die wie Gartentore schwingen. Die Lineale können sich öffnen oder schließen, aber ihre Kanten bleiben immer parallel. Ein Bleistift an der Kante zieht Linien, die sich nie treffen.",
  alt: "Zwei lange, flache Lineale übereinander auf einem Blatt Papier, durch zwei schräge Arme mit je einem Stift an jedem Ende verbunden. Ein Bleistift zieht Linien an der Oberkante des oberen Lineals entlang.",
  parts: {
    held: { name: "Unteres Lineal", note: "Es wird aufs Papier gedrückt und bleibt still." },
    moving: { name: "Oberes Lineal", note: "Es schwingt nach oben und zur Seite, wenn sich die Arme drehen, kippt aber nie." },
    arms: { name: "Schwingarme", note: "Zwei gleich lange Arme, an beiden Enden festgestiftet. Sie bleiben immer parallel zueinander." },
    pencil: { name: "Bleistift", note: "Er zeichnet an der Oberkante des oberen Lineals entlang. Achte darauf, wie sich die Linien häufen." }
  },
  controls: { step: { label: "Abstand zwischen den Linien", presets: { "6": "Eng", "12": "Mittel", "16": "Weit" } } },
  speed: { label: "Tempo", unit: " Zyklen/min" },
  readouts: { g: "Abstand", n: "Linien" },
  how: [
    "Jedes Lineal hat zwei Stifte, und die zwei Arme verbinden sie paarweise. Der Abstand zwischen den Stiften ist an beiden Linealen gleich, und die Arme sind gleich lang. Diese vier Stifte und zwei Lineale bilden immer einen schrägen Kasten, ein Parallelogramm.",
    "In einem Parallelogramm bleiben gegenüberliegende Seiten parallel, wie weit es sich auch neigt. Das obere Lineal gleitet also nach oben und ein wenig zur Seite und dreht sich nie. Der Bleistift zieht parallele Linien.",
    "Probiere Eng aus, dann Weit. Achte darauf, wie die Arme aufrechter stehen und das obere Lineal zur Seite rückt."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Das Blatt Papier und der Bleistift wurden hinzugefügt, damit man die Linien sieht. Die Armlänge, die Stiftpositionen und die Dicken sind erfunden. Beim wirklichen Gebrauch hältst du ein Lineal fest und schiebst das andere; hier bleibt das untere still.",
  values: { "of": "von" },
  text: "Parallellineal, zusammengesetzt aus zwei einfachen Linealen, A, B, die durch zwei drehbar angebrachte Schwingarme, C, C, verbunden sind."
});
