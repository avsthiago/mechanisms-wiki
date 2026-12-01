M507.tr(416, {
  title: "Feder über den Totpunkt",
  lede: "Ein Fußhebel, Tretschemel genannt, dreht ein Rad über eine Kurbel und eine Stange. Zweimal pro Umdrehung zeigt die Stange genau auf die Welle, und ein Tritt bewirkt dort nichts. Eine Feder zieht die Kurbel aus diesen toten Stellen, so läuft der Tretschemel immer an.",
  alt: "Ein schweres Rad mit einer Kurbel auf seiner Fläche. Eine lange Stange hängt vom Kurbelzapfen hinunter zu einem Tretschemel, der nahe dem Boden schwingt. Eine Schnur läuft vom Kurbelzapfen zu einer Federtrommel auf einem Pfosten links.",
  parts: {
    treadle: { name: "Tretschemel", note: "Der Fußhebel. Er schwingt auf einem Stift nahe dem Boden. Der Fuß drückt das lange linke Ende nach unten." },
    wheel: { name: "Rad und Kurbel", note: "Ein schweres Rad mit einer Kurbel auf seiner Fläche. Achte darauf, wie der rote Kurbelzapfen herumläuft." },
    rod: { name: "Pleuel", note: "Verbindet den Kurbelzapfen mit dem kurzen Ende des Tretschemels. Es kann nur entlang seiner Länge drücken oder ziehen." },
    spring: { name: "Feder und Schnur", note: "Eine Schraubenfeder wickelt eine Trommel am festen Pfosten auf. Eine Schnur von der Trommel zieht den Kurbelzapfen immer zum Pfosten hin." }
  },
  controls: { k: { label: "Federstärke", presets: { "1": "Schwach", "5": "Wie gezeichnet", "10": "Stark" } } },
  readouts: { foot: "Fuß", rpm: "Rad", dc: "Vom Totpunkt" },
  how: [
    "Der Fuß drückt den Tretschemel für einige Umdrehungen, dann ruht er. Achte darauf, wo die Kurbel jedes Mal stehen bleibt. Der Fuß kann nur nach unten drücken, er treibt das Rad also während einer halben Umdrehung an. Das schwere Rad trägt es durch die andere Hälfte.",
    "Steht der Kurbelzapfen genau über oder unter der Welle, schiebt die Stange direkt auf die Welle. Dieser Schub kann sie gar nicht drehen. Das sind die toten Stellen. Ohne Hilfe lässt das Gewicht des Tretschemels die Kurbel in einer von ihnen zur Ruhe kommen, und dann steckt der Fuß fest. Die Schnur zieht den Zapfen nach links, so kommt die Kurbel abseits der toten Stellen zur Ruhe.",
    "Ruht die Kurbel seitlich, lässt ein Tritt auf den Tretschemel sie sofort anlaufen. Probiere eine schwache Feder aus und sieh, wie sie nahe einer toten Stelle stehen bleibt oder auf der falschen Seite, wo der Fuß sie nicht anwerfen kann. Probiere dann die Feder wie gezeichnet."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt die Feder als Kreis um einen Pfosten mit einer Linie zum Kurbelzapfen, hier ist es eine Schraubenfeder, die eine Trommel wickelt, und die Linie ist eine Schnur. Das Gestell, der Boden, die Gewichte der Teile, die Reibung in den Lagern und der Tritt des Fußes sind erfunden. Der Fuß ist nicht gezeigt, er drückt nur, solange der Tretschemel nach unten gehen kann.",
  values: { "Pushing": "Tritt", "Resting": "Ruht" },
  text: "Eine Vorrichtung, die der Kurbel einer Tretbewegung über die Totpunkte hilft. Die Schraubenfeder A neigt dazu, die Kurbel B in einer Richtung im rechten Winkel zu den Totpunkten zu bewegen."
});
