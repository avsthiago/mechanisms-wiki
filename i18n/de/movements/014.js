M507.tr(14, {
  title: "Flaschenzug",
  lede: "Ein Seil läuft zwischen zwei Rollensätzen hin und her. So kannst du ein schweres Gewicht mit wenig Zug heben. Dafür musst du viel mehr Seil einziehen.",
  alt: "Zwei Rollenflaschen, eine am Balken aufgehängt und eine, die ein Gewicht trägt, verbunden durch ein Seil, das zwischen ihnen hin und her läuft und nach unten zu einer kleinen Winde am Boden geht.",
  parts: {
    upper: { name: "Obere Flasche", note: "Hängt am Balken und bewegt sich nicht." },
    lower: { name: "Untere Flasche", note: "Trägt das Gewicht und steigt mit ihm auf." },
    sheaves: { name: "Rollen", note: "Räder, über die das Seil läuft. Die der Winde am nächsten drehen sich am schnellsten." },
    rope: { name: "Seil", note: "Ein langes Seil. Ein Ende ist an der oberen Flasche festgebunden, und die Winde zieht am anderen. Achte auf die rote Markierung, dann siehst du, wie weit es sich bewegt." },
    weight: { name: "Gewicht", note: "100 kg, geteilt von allen Seilen, die die untere Flasche halten." },
    winch: { name: "Winde", note: "Sie wickelt das Seil auf. Sie übernimmt die Arbeit einer ziehenden Person." }
  },
  controls: { n: { label: "Rollen in jeder Flasche" } },
  readouts: { f: "Nötiger Zug", r: "Seil gezogen", l: "Gewicht gehoben" },
  how: [
    "Zähle die Seile zwischen den beiden Flaschen. An jeder Rolle der unteren Flasche geht auf jeder Seite ein Seil nach oben. 4 Rollen ergeben also 8 Seile, und alle 8 halten das Gewicht gemeinsam.",
    "Es ist in Wirklichkeit ein langes Seil, deshalb zieht jeder Teil davon gleich stark. Teilen sich 8 Stränge 100 kg, trägt jeder 12,5 kg. Die Winde muss nur einen Strang halten. Das ist Browns Regel: Teile das Gewicht durch die doppelte Zahl der unteren Rollen.",
    "Es gibt einen Haken. Um das Gewicht 1 cm zu heben, müssen alle 8 Stränge 1 cm kürzer werden, also müssen 8 cm Seil eingezogen werden. Weniger Kraft, mehr Seil. Probiere 1 Rolle aus, dann 4, und vergleiche."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt das Seilende lose hängend; die Winde wurde hinzugefügt, damit es irgendwohin geht. Echte Rollen reiben, und echtes Seil ist schwer, deshalb braucht ein echter Flaschenzug etwas mehr Zug als hier gezeigt.",
  values: { " kg of 100": " kg von 100" },
  text: "Flaschenzug. Die mit dieser Vorrichtung gewonnene Kraft wird wie folgt berechnet: Man teilt das Gewicht durch die doppelte Zahl der Rollen in der unteren Flasche; der Quotient ist die Kraft, die zum Ausgleich des Gewichts nötig ist."
});
