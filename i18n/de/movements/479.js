M507.tr(479, {
  title: "Gasbehälter",
  lede: "Eine große umgekehrte Tasse schwimmt in einem Wassertank und enthält Gas. Strömt Gas hinein, steigt die Tasse. Strömt Gas hinaus, sinkt sie. Gewichte an Seilen tragen einen Teil des Gewichts der Tasse, und sie bestimmen, wie stark das Gas zusammengedrückt wird.",
  alt: "Eine kuppelförmige Glocke mit offenem Boden steht in einem Wassertank, der aufgeschnitten ist, damit man hineinsieht. Zwei Seile laufen von der Glocke über zwei Rollen zu zwei schweren Kugeln. Zwei dünne Rohre steigen durch den Boden des Tanks in die Glocke.",
  parts: {
    bell: { name: "Glocke", note: "Eine umgekehrte Tasse ohne Boden. Ihr Rand bleibt unter Wasser, so kann das Gas nicht entweichen. Achte darauf, wie das rote Band steigt und fällt." },
    weights: { name: "Gegengewichte", note: "Zwei schwere Kugeln an Seilen. Sie tragen einen Teil des Gewichts der Glocke, nicht alles." },
    ropes: { name: "Seile und Rollen", note: "Jedes Seil läuft von der Glocke über eine Rolle zu einer Kugel. Geht die Glocke nach oben, kommen die Kugeln herunter." },
    pipes: { name: "Gasrohre", note: "Ein Rohr bringt Gas herein, das andere führt es hinaus. Beide enden über dem Wasser, in der Glocke." }
  },
  controls: { cw: { label: "Gegengewichte", options: { small: "Klein", mid: "Mittel", large: "Groß" } } },
  readouts: { g: "Fluss", v: "Gas", p: "Druck" },
  closed: "Tank",
  how: [
    "Gas geht durch ein Rohr in die Glocke. Die Glocke hat keinen Boden, das Gas drückt also gegen das Dach, und die Glocke steigt. Verlässt das Gas sie durch das andere Rohr, sinkt die Glocke. Das Wasser dichtet den Rand in jeder Stellung ab.",
    "Sieh dir das Wasser in der Glocke an. Es steht tiefer als das Wasser außen. Das Gas muss das Wasser nach unten drücken, um Platz zu schaffen, und der Unterschied zeigt, wie stark das Gas zusammengedrückt wird. Dieser Druck ist das Gewicht, das das Gas trägt, verteilt über das Dach.",
    "Die Kugeln nehmen dem Gas Gewicht ab. Probiere kleine Kugeln aus, dann große. Mit großen Kugeln ist die Glocke leichter, der Druck ist sanfter, und das Wasser innen steht fast auf gleicher Höhe wie das Wasser außen. Wähle Geschlossen, um den Gasbehälter so zu sehen, wie er von außen aussieht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Der Tank ist rund und vorn aufgeschnitten, damit man hineinsieht. Die Pfosten, die die Rollen halten, die Größen, die Seillängen und die drei Kugelgrößen sind erfunden. Der Wasserstand außen bleibt gleich, und die Gaspunkte zeigen nur, wie viel Gas in der Glocke ist.",
  values: { "In": "Hinein", "Out": "Hinaus", "Still": "Ruhig", " %": " %", " mm": " mm" },
  text: "Gasbehälter. Das unten offene Gefäß A ist in dem Wassertank B angeordnet und durch Gewichte C, C teilweise ausgeglichen. Das Gas tritt durch das eine der beiden durch den Boden des Tanks geführten Rohre in den Gasbehälter ein und verlässt ihn durch das andere. Wenn Gas eintritt, steigt das Gefäß A, und umgekehrt. Der Druck wird geregelt, indem man die Gewichte C, C vermehrt oder verringert."
});
