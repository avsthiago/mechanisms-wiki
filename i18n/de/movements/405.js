M507.tr(405, {
  title: "Hyperbeln zeichnen",
  lede: "Ein Lineal, das sich um einen Stift dreht, und ein Stück Schnur zeichnen eine Hyperbel, eine Kurve mit zwei offenen Ästen. Der Bleistift hält die Schnur straff am Lineal. Dann wird das Lineal zum anderen Stift gesetzt, um die gegenüberliegende Kurve zu zeichnen.",
  alt: "Zwei gepunktete Linien kreuzen sich auf einem Blatt Papier. Zwei Stifte stehen auf der senkrechten Linie, einer über der Kreuzung und einer darunter. Ein langes Lineal dreht sich um den oberen Stift. Eine Schnur läuft vom unteren Ende des Lineals an seiner Kante nach oben zu einem Bleistift und vom Bleistift zum unteren Stift. Der Bleistift zeichnet eine Kurve, die sich um den unteren Stift biegt.",
  parts: {
    rule: { name: "Lineal", note: "Dreht sich um einen Stift. Seine Kante zeigt immer genau auf diesen Stift. Es wird umgedreht, um die andere Hälfte jeder Kurve zu zeichnen." },
    string: { name: "Schnur", note: "Am fernen Ende des Lineals festgebunden und um den anderen Stift geschlungen. Ihre Länge ändert sich nie." },
    pins: { name: "Stifte", note: "Zwei Stifte auf der senkrechten Linie. Sie sind die zwei Brennpunkte der Kurven." },
    pencil: { name: "Bleistift", note: "Hält die Schnur straff am Lineal. Achte darauf, wie er beide Kurven nachzeichnet." }
  },
  controls: { a: { label: "Länge der Schnur", options: { "95": "Kurz", "84": "Mittel", "70": "Lang" } } },
  readouts: { r1: "Zum Linealstift", r2: "Zum Schnurstift", d: "Unterschied" },
  speed: { label: "Geschwindigkeit", unit: " Runden/min" },
  how: [
    "Das Lineal dreht sich um den oberen Stift. Die Schnur läuft vom Ende des Lineals an seiner Kante entlang zum Bleistift und dann zum unteren Stift. Schwingt das Lineal hinaus, gleitet der Bleistift an ihm entlang und zeichnet die untere Kurve. Dann wird das Lineal umgedreht, um die andere Hälfte zu zeichnen.",
    "Bewegt sich der Bleistift vom Stift des Lineals weg, wird die Schnur am Lineal kürzer. Die ganze Schnur geht in den Teil zwischen dem Bleistift und dem anderen Stift. Beide Abstände wachsen also um denselben Betrag, und ihr Unterschied ändert sich nie. Das macht die Kurve zu einer Hyperbel.",
    "Danach tauschen Lineal und Schnur die Stifte, und die obere Kurve wird auf dieselbe Weise gezeichnet. Probiere eine kurze Schnur aus, dann eine lange, und achte auf den Unterschied in den Anzeigen und auf die Form der Kurven."
  ],
  note: "Dieses Modell ist nach Browns Beschreibung nachgebaut. Das Papier, die Länge des Lineals und die Schnurlängen sind erfunden. Brown zeichnet einen Faden, der am Ende des Lineals festgebunden ist, hier liegt er an der Kante des Lineals. Das Lineal wird von seinem Stift abgehoben, um es umzudrehen und zum anderen Stift zu setzen. Brown nennt die Kurve an einer Stelle eine Parabel, aber das Werkzeug zeichnet eine Hyperbel.",
  text: "Mechanisches Mittel zum Zeichnen von Hyperbeln, wenn ihre Brennpunkte und Scheitel gegeben sind. Angenommen, die Kurven seien zwei einander gegenüberliegende Hyperbeln, die Punkte in der senkrechten gepunkteten Mittellinie ihre Brennpunkte. Ein Ende des Lineals dreht sich um den einen Brennpunkt als Mittelpunkt, durch den eine Kante läuft. Ein Ende eines Fadens ist um einen Stift am anderen Brennpunkt geschlungen, und das andere Ende wird am anderen Ende des Lineals gehalten, mit gerade so viel Spiel dazwischen, dass die Höhe den Scheitel erreichen kann, wenn das Lineal mit der Mittellinie zusammenfällt. Ein Bleistift, der in der Fadenschlinge gehalten und dicht am Lineal geführt wird, während dieses von der Mittellinie wegbewegt wird, beschreibt die eine Hälfte der Parabel; das Lineal wird dann für die andere Hälfte umgekehrt."
});
