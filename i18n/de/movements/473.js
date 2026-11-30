M507.tr(473, {
  title: "Wasserluftpumpe",
  lede: "Eine einfache Pumpe, um schlechte Luft aus einer tiefen Grube zu saugen. Ein Bottich hängt umgekehrt in einem größeren Bottich mit Wasser, und zwei Hebel heben ihn und lassen ihn herab. Zwei Klappen, die nur nach oben öffnen, schicken die Luft in eine Richtung.",
  alt: "Ein Holzgestell mit zwei langen Hebeln oben. Seile von den Hebeln kreuzen sich und halten ein Fass, das umgekehrt in einem größeren Bottich mit Wasser steht. Beide Bottiche sind in der Mitte aufgeschnitten. Ein Rohr kommt durch den Boden des großen Bottichs herauf bis knapp über das Wasser.",
  parts: {
    vat: { name: "Wasserbottich", note: "Der große Bottich, fast bis oben mit Wasser gefüllt. Das Wasser dichtet den unteren Rand des oberen Bottichs ab, damit keine Luft von unten hineinschlüpft." },
    bell: { name: "Oberer Bottich", note: "Er steht umgekehrt im Wasser. Er hat ein kurzes Rohr mit einer Klappe oben. Hebt man ihn, entsteht innen Platz für Luft; senkt man ihn, wird die Luft hinausgedrückt." },
    pipe: { name: "Saugrohr", note: "Es kommt aus der Grube und steigt durch das Wasser bis knapp über dessen Oberfläche. Es endet in einer Klappe." },
    flaps: { name: "Klappen", note: "Zwei kleine Deckel, die nur nach oben öffnen können. Achte darauf, wie sie sich abwechseln: Die untere öffnet, wenn der Bottich steigt, die obere, wenn er fällt." },
    levers: { name: "Hebel", note: "Zwei lange Stangen auf Stiften oben am Gestell. Zieht man die hängenden Griffe nach unten, hebt sich der obere Bottich an seinen gekreuzten Seilen." }
  },
  controls: { stroke: { label: "Hub", options: { short: "Kurz", full: "Voll" } } },
  speed: { label: "Pumpen", unit: " pro Minute" },
  readouts: { p: "Innen", v: "Gas abgesaugt" },
  closed: "Bottiche",
  how: [
    "Sieh zu, wie der obere Bottich im Wasser auf und ab geht. Steigt er, öffnet die Klappe am Rohr, und Gas aus der Grube strömt in den Bottich hinauf. Fällt er, schließt diese Klappe, die Klappe oben öffnet, und das Gas wird ins Freie gedrückt.",
    "Das Wasser wirkt als Dichtung. Unter dem Rand des oberen Bottichs kann keine Luft eindringen, die einzigen Wege hinein und hinaus sind also die beiden Klappen. Hebt man den Bottich, ist innen mehr Platz, die Luft darin wird dünner, und das Gas aus der Grube wird hineingedrückt, um ihn zu füllen. Senkt man den Bottich, wird dieses Gas zusammengedrückt und kann nur oben entweichen. Brown sagt, diese Pumpe wurde benutzt, um ein schweres, erstickendes Gas aus einem tiefen Schacht zu entfernen.",
    "Probiere einen kurzen Hub aus, dann einen vollen. Zähle, wie viel Gas jeder Hub absaugt. Wähle Geschlossen, um die Bottiche so zu sehen, wie sie von außen aussehen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Beide Bottiche sind in der Mitte aufgeschnitten, damit man hineinsieht. Das Gestell ist mit zwei oberen Balken gezeichnet, damit die Seile dazwischen hindurchlaufen können, und das Brett unter dem Bottich, die Stelle, an der das Rohr den Bottich verlässt, und alle Größen sind erfunden. Die Punkte zeigen das Gas. Das Wasser im oberen Bottich sinkt und steigt mit dem Druck ein wenig; das ist vergrößert, damit du es siehst.",
  values: { " kPa": " kPa", " L": " L" },
  keep: ["kPa"],
  text: "Luftpumpe einfacher Bauart. Ein kleinerer Bottich steht umgekehrt in einem größeren. Der größere enthält Wasser bis zur oberen gestrichelten Linie, und das Rohr vom Schacht oder dem leerzupumpenden Raum geht durch ihn hindurch bis einige Zoll über das Wasser und endet mit einem nach oben öffnenden Ventil. Der obere Bottich hat ein kurzes Rohr und ein nach oben öffnendes Ventil oben und ist an Seilen von Hebeln aufgehängt. Wenn der obere Bottich sinkt, wird ein großer Teil der Luft darin durch das obere Ventil ausgestoßen, so dass beim späteren Heben die Verdünnung darin Gas oder Luft durch das untere Ventil aufsteigen lässt. Diese Pumpe wurde erfolgreich benutzt, um Kohlensäure aus einem großen und tiefen Schacht abzuziehen."
});
