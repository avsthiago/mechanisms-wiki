M507.tr(468, {
  title: "Biegsame Wasserleitung",
  lede: "Eine Wasserleitung aus kurzen steifen Stücken, die durch Kugelgelenke verbunden sind, kann sich an jedem Gelenk biegen. Quer über ein Flussbett gelegt, folgt sie dem Bett und führt trotzdem Wasser, ohne zu lecken.",
  alt: "Eine Wasserleitung aus vier kurzen Stücken liegt auf einem erst schrägen, dann flachen Bett. Jedes Stück ruht auf zwei Holzstämmen, mit Eisenbändern über dem Rohr. An jedem Gelenk verbindet eine große Kugelgelenk-Muffe zwei Stücke, und ein Scharnierstift lässt sie auf und ab schwingen.",
  parts: {
    pipes: { name: "Rohrstücke", note: "Kurze steife Stücke Eisenrohr. Wasser läuft hindurch. Sie biegen sich nicht, aber sie schwenken gegeneinander." },
    joints: { name: "Kugelgelenke", note: "Eine Kugel an einem Rohr sitzt in einer Pfanne am nächsten. Die Rohre können sich neigen, und das Wasser bleibt drin." },
    frames: { name: "Holzgestelle", note: "Zwei Stämme unter jedem Stück, mit Eisenbändern am Rohr befestigt. Sie halten jedes Stück ruhig auf dem Bett." },
    hinges: { name: "Scharnierplatten", note: "Eisenplatten auf jeder Seite eines Gelenks, durch einen Stift verbunden. Der Stift ist rot. Achte auf ihn, wenn sich die Leitung biegt." }
  },
  controls: { bed: { label: "Form des Bettes", options: { drawn: "Böschung", flat: "Eben", valley: "Flussrinne", ridge: "Kuppe" } } },
  speed: { label: "Wassergeschwindigkeit" },
  readouts: { bend: "Biegung", drop: "Gefälle" },
  how: [
    "Die Leitung ist eine Kette kurzer steifer Rohre. An jedem Gelenk sitzt eine Kugel in einer Pfanne, ein Rohr kann sich also ein wenig gegen das nächste neigen. Jedes Rohr liegt auf zwei Stämmen, und Eisenplatten und ein Stift an jedem Gelenk lassen auch die Stämme schwingen.",
    "Das Bett unter dem Fluss ist nicht eben. Jedes Gelenk dreht sich gerade so weit, dass die Rohre auf dem Bett liegen. Kein einzelnes Rohr biegt sich, aber die ganze Leitung schon. Das Wasser fließt durch jedes Gelenk weiter.",
    "Brown sagt, die Leitung wurde an einem Ufer gebaut und über den Fluss gezogen. Das Biegen ließ sie dem Bett folgen, während sie gezogen wurde. Wähle eine Bettform und sieh, wie die Rohre eine neue Linie finden, und vergleiche die größte Biegung in jeder."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Es zeigt die Seitenansicht wie im oberen Bild. Die Zahl der Stücke, ihre Größen, die Stämme, die Bänder, die Scharnierplatten und das Bett darunter sind erfunden, und das Bett hat immer genau das Gefälle, das die Leitung braucht. Das Wasser ist als bewegte Punkte gezeichnet.",
  values: { " cm": " cm" },
  text: "Biegsame Wasserleitung, Grundriss und Schnitt. Zwei Rohre von 15 und 18 Zoll Innendurchmesser, deren Gelenke zum Teil so ausgeführt sind, führen Wasser über den Clyde zum Wasserwerk von Glasgow. Die Rohre sind an kräftigen Holzgestellen befestigt, die Scharniere mit waagerechten Zapfen haben. Gestelle und Rohre wurden am Südufer des Flusses zusammengebaut, und, nachdem das nördliche Ende des Rohrs verstopft war, wurden sie von Maschinen am Nordufer hinübergezogen, wobei ihr biegsamer Aufbau sie dem Flussbett folgen ließ."
});
