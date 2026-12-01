M507.tr(10, {
  title: "Gewölbte Kegelscheiben",
  lede: "Zwei gewölbte Kegel zeigen in entgegengesetzte Richtungen und sind durch einen Riemen verbunden. Der obere ist nach innen gewölbt, der untere nach außen. Verschiebt man den Riemen, ändert sich die untere Drehzahl sanft, und der Riemen bleibt überall gleich straff.",
  alt: "Zwei lange gewölbte Kegel auf waagerechten Wellen, einer über dem anderen, die in entgegengesetzte Richtungen zeigen. Der obere hat nach innen gewölbte Seiten, der untere nach außen gewölbte. Ein offener flacher Riemen verbindet sie und kann entlang ihrer Länge gleiten.",
  parts: {
    drive: { name: "Oberer Kegel", note: "Seine Seiten sind nach innen gewölbt. Ein Motor dreht ihn mit gleichmäßiger Drehzahl, und er zieht den Riemen. Achte auf seinen dunklen Streifen." },
    driven: { name: "Unterer Kegel", note: "Seine Seiten sind nach außen gewölbt. Seine Drehzahl hängt davon ab, wo der Riemen auf ihm sitzt." },
    belt: { name: "Riemen", note: "Ein flacher Ring aus Leder, nicht gekreuzt. Er kann an den Kegeln entlanggleiten, ändert aber nie seine Länge. Achte auf die rote Markierung, wie sie herumläuft." }
  },
  controls: { pos: { label: "Riemenstellung", presets: { "0": "Langsam", "50": "Mittel", "100": "Schnell" } } },
  readouts: { in: "Oben", out: "Unten" },
  how: [
    "Der obere Kegel dreht sich mit gleichmäßiger Drehzahl und zieht den Riemen. Der Riemen dreht den unteren Kegel in dieselbe Richtung. Wo der obere Kegel dick ist, ist der untere dünn.",
    "Bei jeder Umdrehung eines Kegels läuft der Riemen einmal um den Kegel. Bei Schnell sitzt der Riemen dort, wo der obere Kegel dick und der untere dünn ist, deshalb dreht sich der untere Kegel schneller. Bei Langsam dreht er sich langsamer.",
    "Ein Riemen, der nicht gekreuzt ist, braucht zwischen einer großen und einer kleinen Scheibe etwas mehr Länge. Die beiden Durchmesser können also nicht überall einfach gleich viel ergeben. In der Mitte, wo die Kegel einander in der Größe am nächsten sind, müssen sie etwas dicker sein. Darum sind die Seiten gewölbt. Probiere Langsam, Mittel und Schnell aus. Der Riemen bleibt an jeder Stelle gleich straff."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung und Beschreibung nachgebaut. Die Größen und der Rahmen sind erfunden, und der obere Kegel gilt als Antrieb. Brown gibt die Kurven nicht an. Hier wurde die obere Kurve so gewählt, dass sie seiner Zeichnung ähnelt. Die untere Kurve wurde dann aus der genauen Länge eines offenen Riemens berechnet, damit der Riemen an jeder Stelle gleich lang ist. Ihre Wölbung ergab sich aus dieser Rechnung und nicht durch Abzeichnen. Echte Kegelantriebe haben eine Gabel, die den Riemen verschiebt; sie ist weggelassen.",
  text: "Ist eine Abwandlung von 9, wobei die Scheiben eine andere Form haben."
});
