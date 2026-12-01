M507.tr(475, {
  title: "Bilgenejektor",
  lede: "Eine Pumpe ohne bewegte Teile. Ein schneller Dampfstrahl bläst durch eine runde Kammer nach oben und reißt Wasser mit. Sie diente dazu, das schmutzige Wasser vom Boden eines Schiffes auszupumpen.",
  alt: "Eine bauchige runde Kammer, in der Mitte aufgeschnitten, mit einem Rohr, das von ihrem Boden nach unten führt, und einem Rohr, das von ihrer Oberseite nach oben führt. Ein Dampfrohr kommt seitlich herein, biegt nach oben und zeigt in das obere Rohr.",
  parts: {
    chamber: { name: "Kammer", note: "Der bauchige Kasten in der Mitte, aufgeschnitten, damit du hineinsiehst. Der Strahl, das aufsteigende Wasser und das abfließende Wasser treffen sich hier." },
    suck: { name: "Saugrohr", note: "Es hängt in das Wasser, das abgepumpt werden soll. Das Wasser steigt darin auf, weil der Strahl die Luft darüber wegnimmt." },
    out: { name: "Druckrohr", note: "Es führt das Wasser fort. Der Strahl drückt das Wasser dadurch nach oben." },
    steam: { name: "Dampfrohr", note: "Es bringt Dampf aus dem Kessel. Es biegt in der Kammer nach oben, so zeigt sein enges Ende geradewegs in das Druckrohr." }
  },
  controls: { jet: { label: "Strahl aus", options: { steam: "Dampf", air: "Druckluft" } } },
  readouts: { q: "Fluss", v: "Gehoben" },
  closed: "Rohre",
  how: [
    "Dampf schießt aus dem engen Ende des gebogenen Rohrs und geradewegs durch das Druckrohr nach oben. Zuerst ist die Kammer voll Luft. Sieh zu, wie das Wasser im Saugrohr steigt, bis es die Kammer füllt.",
    "Ein schneller Strahl reißt die Luft oder das Wasser neben sich mit. So trägt der Strahl die Luft oben hinaus, und die Luft, die außen auf das Wasser drückt, schiebt Wasser im Saugrohr hinauf, um ihren Platz einzunehmen. Dann reißt der Strahl das Wasser hinaus, und mehr Wasser folgt in einem gleichmäßigen Strom. Der Dampf trifft auf das kalte Wasser und wird wieder zu Wasser, er verschwindet also im Strom.",
    "Probiere Druckluft statt Dampf aus. Sie hebt das Wasser genauso, aber Luft wird nicht zu Wasser. Sieh, wie ihre Blasen im Druckrohr aufsteigen. Wähle Geschlossen, um die Rohre so zu sehen, wie sie von außen aussehen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die vordere Hälfte der Rohre und der Kammer ist weggeschnitten, damit man hineinsieht, wie im Stich. Die Länge der Rohre, die Geschwindigkeiten und die Durchflusszahlen sind erfunden. Die Punkte zeigen Wasser, Dampf und Luft. Echtes Wasser nahe am Strahl wirbelt und vermischt sich; hier strömt es einfach auf glatten Bahnen nach oben.",
  values: { " L/min": " L/min", " L": " L" },
  text: "Bilgenejektor (Brears Patent) zum Ausstoßen von Bilgenwasser aus Schiffen oder zum Heben und Drücken von Wasser unter verschiedenen Umständen. D ist eine Kammer mit einem angebrachten Saugrohr B und Druckrohr C und einem seitlich eintretenden Dampfrohr, dessen Düse zum Druckrohr gerichtet ist. Ein durch A eintretender Dampfstrahl treibt die Luft aus D und C, erzeugt ein Vakuum in B und bewirkt, dass das Wasser durch B aufsteigt und durch D und C in einem regelmäßigen und gleichbleibenden Strom fließt. Statt des Dampfes kann Druckluft verwendet werden."
});
