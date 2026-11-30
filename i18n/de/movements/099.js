M507.tr(99, {
  title: "Spiralführung",
  lede: "Eine flache Scheibe hat auf ihrer Fläche eine Spiralnut. Eine kleine Rolle sitzt in der Nut und wird von einer gleitenden Stange gehalten. Wenn sich die Scheibe dreht, schiebt die Nut die Rolle gleichmäßig weiter. So wird ein Bohrer langsam und gleichmäßig vorgeschoben.",
  alt: "Eine große senkrechte Scheibe mit einer erhabenen Spiralrippe mit mehreren Windungen auf ihrer Fläche. Darunter gleitet eine Stange zwischen zwei Führungen auf und ab. Eine kleine Rolle oben auf der Stange sitzt zwischen zwei Windungen der Spirale.",
  parts: {
    disc: { name: "Scheibe", note: "Das treibende Rad. Es dreht sich auf einer Welle, die genau auf dich zeigt." },
    thread: { name: "Spiralrippe", note: "Eine erhabene Rippe, die sich in mehreren Windungen von der Mitte nach außen windet. Die Lücke zwischen zwei Windungen ist die Bahn, in der die Rolle läuft." },
    roller: { name: "Rolle", note: "Ein kleines Rad, das zwischen zwei Windungen der Rippe sitzt. Achte darauf: Es wird auf der Bahn nach außen geschoben, während sich die Scheibe dreht." },
    slide: { name: "Gleitende Stange", note: "Sie trägt die Rolle und gleitet in ihren Führungen geradlinig auf und ab. An einer Bohrmaschine würde sie den Bohrer tragen." }
  },
  controls: { dir: { label: "Drehung", options: { fwd: "Vorwärts", back: "Rückwärts", both: "Hin und her" } } },
  readouts: { t: "Scheibe gedreht", s: "Weg der Stange" },
  how: [
    "Achte auf die Rolle. Sie sitzt in der Lücke zwischen zwei Windungen der Spirale und kann deshalb nicht abwandern. Die Stange, an der sie befestigt ist, kann nur geradlinig auf und ab gleiten, zur Mitte der Scheibe hin.",
    "Wenn sich die Scheibe dreht, zieht jede Windung der Rippe an der Rolle vorbei und schiebt sie weiter. Bei jeder vollen Umdrehung der Scheibe rückt die Rolle genau eine Lücke zwischen den Windungen nach außen. Deshalb bewegt sich die Stange gleichmäßig und langsam, egal wie schnell sich die Scheibe dreht.",
    "Probiere Vorwärts aus. Die Stange geht nach unten. Am Ende der Nut kann die Rolle nicht weiter, deshalb bleibt die Scheibe stehen. Probiere jetzt Rückwärts aus, dann Hin und her. Dreht man die Scheibe andersherum, zieht sie die Stange zurück."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt eine Nut, hier ist sie als erhabene Rippe gezeichnet, mit der Rolle zwischen zwei Windungen. Die Stange, die Führungen, der Ständer, die Zahl der Windungen und alle Maße sind erfunden. Brown zeigt keinen Bohrer, deshalb ist keiner dargestellt. Im Modell bleibt die Scheibe stehen, wenn die Rolle eines der beiden Enden der Spirale erreicht.",
  values: { " turns": " Umdrehungen" },
  text: "Spiralführung auf der Fläche einer Scheibe befestigt; für den Vorschub einer Bohrmaschine verwendet."
});
