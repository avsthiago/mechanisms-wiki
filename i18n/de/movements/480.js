M507.tr(480, {
  title: "Gasbehälter mit Führungsrohr",
  lede: "Eine schwimmende Glocke speichert Gas über Wasser, sie steigt, wenn Gas hereinkommt, und sinkt, wenn es hinausgeht. Ein an der Glocke befestigtes Rohr gleitet über ein stehendes Rohr im Tank. Das stehende Rohr hält die Glocke gerade und aufrecht, so kann sie weder kippen noch klemmen.",
  alt: "Eine kuppelförmige Glocke mit offenem Boden steht in einem runden Wassertank, der aufgeschnitten ist, damit man hineinsieht. Ein hohes dünnes Rohr steht in der Mitte des Tanks und geht durch das Dach der Glocke. Ein weiteres Rohr hängt vom Dach um es herum. Zwei dünne Gasrohre steigen auf jeder Seite aus dem Boden.",
  parts: {
    bell: { name: "Glocke und ihr Rohr", note: "Eine umgekehrte Tasse ohne Boden, mit einem kurzen Rohr am Dach, das über das stehende Rohr nach unten gleitet. Achte darauf, wie das rote Band steigt und fällt." },
    post: { name: "Stehendes Rohr", note: "Am Boden des Tanks befestigt. Es bleibt still und führt die Glocke wie eine Schiene." },
    pipes: { name: "Gasrohre", note: "Ein Rohr bringt Gas herein, das andere führt es hinaus. Beide enden über dem Wasser, in der Glocke." }
  },
  controls: { ld: { label: "Gewicht der Glocke", options: { light: "Leicht", mid: "Mittel", heavy: "Schwer" } } },
  readouts: { g: "Fluss", v: "Gas", p: "Druck" },
  closed: "Tank",
  how: [
    "Gas geht durch ein Rohr in die Glocke, so steigt die Glocke. Verlässt das Gas sie durch das andere Rohr, sinkt die Glocke. Ihr offener Rand bleibt immer unter Wasser, das das Gas einschließt.",
    "Die Glocke hat keine Gewichte, ihr eigenes Gewicht drückt also das Gas zusammen. Sieh dir das Wasser in der Glocke an. Es steht tiefer als das Wasser außen, und der Unterschied zeigt den Druck. Ein schmaler Kanal zwischen den beiden Rohren hält Wasser auf der Höhe des Wassers außen.",
    "Das Rohr an der Glocke gleitet auf dem stehenden Rohr, die Glocke kann sich also nur gerade auf und ab bewegen. Probiere eine leichte Glocke aus, dann eine schwere. Die schwere Glocke drückt das Gas stärker zusammen und drückt das Wasser innen tiefer. Wähle Geschlossen, um den Gasbehälter so zu sehen, wie er von außen aussieht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Der Tank ist rund und vorn aufgeschnitten, damit man hineinsieht. Die Größen, der Spalt zwischen den beiden Rohren und die drei Glockengewichte sind erfunden. Das Wasser außen wird auf einer Höhe gehalten, und die Gaspunkte zeigen nur, wie viel Gas in der Glocke ist.",
  values: { "In": "Hinein", "Out": "Hinaus", "Still": "Ruhig", " %": " %", " mm": " mm" },
  text: "Eine andere Art Gasbehälter. In dem Gefäß A ist ein mittleres Rohr a fest angebracht, das auf einem festen Rohr b in der Mitte des Tanks gleitet."
});
