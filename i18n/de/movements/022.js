M507.tr(22, {
  title: "Rollen, jede an einem eigenen Seil",
  lede: "Mehrere Rollen hängen übereinander, jede in ihrer eigenen Seilschlaufe. Jede Rolle halbiert den Zug, deshalb heben drei von ihnen das Achtfache dessen, woran du ziehst. Dafür steigt das Gewicht sehr langsam.",
  alt: "Ein Balken mit einer festen Rolle an seinem rechten Ende. Darunter hängen drei Rollen in einer schrägen Linie, jede in einer Seilschlaufe, die am Balken und an der Rolle darüber festgebunden ist. Ein Gewicht hängt an der untersten Rolle, und das freie Seilende läuft von der festen Rolle nach unten zu einer Winde mit Kurbel.",
  parts: {
    frame: { name: "Obere Rolle", note: "Unter dem Balken befestigt. Sie lenkt das Seil nur um, damit du nach unten statt nach oben ziehen kannst." },
    pulleys: { name: "Lose Rollen", note: "Jede hängt in ihrer eigenen Seilschlaufe. Jede steigt halb so schnell wie die darüber." },
    rope: { name: "Seile", note: "Jede Schlaufe ist mit einem Ende am Balken und mit dem anderen an der Rolle darüber festgebunden. Achte auf die rote Markierung, dann siehst du, wie weit das freie Ende gezogen wird." },
    weight: { name: "Gewicht", note: "100 kg, an der untersten Rolle aufgehängt. Es steigt am langsamsten von allen." },
    winch: { name: "Winde", note: "Eine Trommel, von einer Kurbel gedreht. Sie wickelt das freie Seilende auf, deshalb siehst du, wie viel Seil gezogen wird." }
  },
  controls: { n: { label: "Lose Rollen" } },
  readouts: { r: "Seil gezogen", l: "Gewicht gehoben" },
  how: [
    "Sieh dir die unterste Rolle an. Sie hängt in einer Seilschlaufe. Ein Ende ist am Balken festgebunden und das andere an der Rolle darüber. Zwei Seile halten sie also, und jedes trägt die Hälfte des Gewichts.",
    "Die Rolle darüber tut dasselbe. Sie muss nur diese Hälfte halten, und ihre eigenen zwei Seile teilen sie wieder. Bei 3 Rollen werden aus 100 kg erst 50, dann 25, dann 12,5 kg an deiner Hand. Das ist 2 × 2 × 2 = 8-mal weniger.",
    "Sieh dir nun die Geschwindigkeiten an. Jede Rolle steigt halb so schnell wie die darüber. Ziehst du 8 cm Seil ein, steigen die Rollen 4 cm, 2 cm und 1 cm. Probiere 2 Rollen aus, dann 4, und vergleiche, wie weit sich das Gewicht bewegt."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut, die 3 lose Rollen zeigt; mit der Auswahl kannst du auch 2 oder 4 ausprobieren. Brown lässt das Seilende lose hängen; hier läuft es gerade nach unten zu einer Winde. Die Winde, die Rahmen um die Rollen, die Ringe und das Gewicht sind erfunden. Echte Rollen reiben auf ihren Stiften und haben ein eigenes Gewicht, deshalb ist ein echter Zug etwas größer.",
  text: "Sind verschiedene Anordnungen von Rollen. Für diese Rollen gilt die folgende Regel: In einem Rollensystem, in dem jede Rolle von einer Schnur umfasst wird, die mit einem Ende an einem festen Punkt und mit dem anderen in der Mitte der beweglichen Rolle befestigt ist, ist die Wirkung des Ganzen gleich der Zahl 2, so oft mit sich selbst multipliziert, wie das System bewegliche Rollen hat."
});
