M507.tr(15, {
  title: "Whites Flaschenzug",
  lede: "Zwei Flaschen, jede mit einem Rad, in das drei Rillen verschiedener Größe geschnitten sind. Ein Seil läuft zwischen ihnen hin und her, deshalb teilen sich sechs Seile das Gewicht. Die Rillen sind so abgestuft, dass sich jedes Rad als ein Stück dreht und das Seil nie reibt.",
  alt: "Zwei Rollenflaschen, eine am Balken aufgehängt und eine, die ein Gewicht trägt. Jede enthält ein Rad mit drei Rillen, die immer kleiner werden. Ein Seil läuft zwischen den Rillen hin und her und nach unten zu einer kleinen Winde.",
  parts: {
    upper: { name: "Obere Flasche", note: "Hängt am Balken und bewegt sich nicht. Das Ende des Seils ist unten daran festgebunden." },
    lower: { name: "Untere Flasche", note: "Trägt das Gewicht und steigt mit ihm auf." },
    sheaves: { name: "Rillenräder", note: "Jedes Rad hat drei Rillen. Das untere hat die Größen 1, 3 und 5, das obere 2, 4 und 6. Der dunkle Streifen zeigt, wie sie sich drehen." },
    rope: { name: "Seil", note: "Ein langes Seil vom festgebundenen Ende bis zur Winde. Jeder Strang hat eine rote Markierung: Je näher an der Winde, desto schneller läuft er." },
    weight: { name: "Gewicht", note: "100 kg, geteilt von den sechs Seilen, die die untere Flasche halten." },
    winch: { name: "Winde", note: "Sie wickelt das Seil auf. Sie übernimmt die Arbeit einer ziehenden Hand." }
  },
  controls: { k: { label: "Jede Flasche hat", options: { solid: "Ein Rillenrad", loose: "Lose Rollen" } } },
  readouts: { r: "Seil gezogen", l: "Gewicht gehoben" },
  how: [
    "Zähle die Seile zwischen den beiden Flaschen. Es sind sechs, und alle sechs halten die untere Flasche. Die Winde muss also nur ein Sechstel des Gewichts ziehen.",
    "Heb nun das Gewicht ein kleines Stück, sagen wir 1 cm. Jedes Seil zwischen den Flaschen muss 1 cm kürzer werden. Fang am festgebundenen Ende an. Das erste Seil braucht 1 cm, also läuft 1 cm Seil um die erste untere Rille. Das nächste Seil braucht ebenfalls sein eigenes 1 cm, also laufen 2 cm über die erste obere Rille. Dann 3, 4, 5 und 6 cm. Darum zieht die Winde 6 cm ein.",
    "Eine doppelt so große Rille nimmt bei einer Umdrehung doppelt so viel Seil mit. Rillen der Größen 1, 3 und 5 unten und 2, 4 und 6 oben lassen jedes Rad also als festes Stück ohne Reibung laufen. Probiere lose Rollen aus: Sie sind alle gleich groß, deshalb muss sich jede mit ihrer eigenen Drehzahl drehen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown gibt die Kraft mit 1 zu 7 an. Zählt man die Seile in seiner Zeichnung, halten sechs die untere Flasche, das ergibt 1 zu 6, und das zeigt das Modell. Brown lässt das Seilende lose hängen; eine kleine Winde wurde hinzugefügt, die daran zieht. Das Gewicht, die Größen und die Stelle, an der das Seilende festgebunden ist, sind erfunden. Echte Räder reiben auf ihren Stiften immer noch ein wenig.",
  keep: ["Whites"],
  text: "Stellt den sogenannten Whiteschen Flaschenzug dar, der entweder mit einzelnen losen Rollen gebaut werden kann oder mit einer Reihe von Rillen, die in einen festen Block geschnitten sind, wobei die Durchmesser im Verhältnis zur Geschwindigkeit des Seils gewählt werden, nämlich 1, 3 und 5 für den einen Block und 2, 4 und 6 für den anderen. Kraft wie 1 zu 7."
});
