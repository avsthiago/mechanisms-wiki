M507.tr(31, {
  title: "Schnecke und Schneckenrad",
  lede: "Eine Schraube auf einer waagerechten Welle dreht ein Zahnrad direkt unter ihr. Bei jeder Umdrehung der Schraube rückt das Rad nur um einen Zahn weiter. So wird aus einer schnellen Welle eine sehr langsame und starke, im rechten Winkel zur ersten.",
  alt: "Ein großes, aufrecht stehendes Zahnrad von vorn gesehen. Darüber liegt eine kurze Schraube auf einer waagerechten Welle, ihr Gewinde sitzt in einer Lücke zwischen den obersten Zähnen. Eine Kurbel dreht die Schraube, und ein Zahn des Rades ist rot.",
  parts: {
    worm: { name: "Schnecke", note: "Eine kurze Schraube, fest auf der waagerechten Welle, auch Schneckenwelle genannt. Achte auf den roten Streifen auf der Welle, um die Umdrehungen zu zählen." },
    wheel: { name: "Schneckenrad", note: "Ein Zahnrad, Schneckenrad genannt, dessen obere Zähne im Gewinde der Schnecke sitzen. Achte auf den roten Zahn, der langsam weiterwandert, einen Zahn pro Umdrehung der Schnecke." },
    crank: { name: "Kurbel", note: "Der Griff, der die Schnecke dreht. In einer echten Maschine würde ein Motor das tun." }
  },
  controls: { starts: { label: "Schnecke", options: { 1: "Ein Gang", 2: "Zwei Gänge" } } },
  readouts: { in: "Schnecke", out: "Rad" },
  how: [
    "Dreh die Kurbel, und die Schraube, Schnecke genannt, dreht sich auf ihrer Welle. Ihr Gewinde scheint seitlich an der Welle entlangzugleiten. Es sitzt in einer Lücke zwischen zwei Zähnen des Rades und schiebt so einen Zahn weiter.",
    "Bei einer Umdrehung der Schnecke wandert das Gewinde um den Abstand von einem Gang zum nächsten. Dieser Abstand ist so groß wie der von einem Zahn zum nächsten. Also rückt das Rad pro Umdrehung um einen Zahn weiter. Das Rad kann die Schnecke nicht zurückdrehen, denn wenn es einen Zahn schiebt, klemmt er sich nur am Gewinde fest.",
    "Manche Schnecken haben zwei Gänge, die nebeneinander gewickelt sind. Dann rückt das Rad pro Umdrehung um zwei Zähne weiter und läuft doppelt so schnell. Probiere Ein Gang aus, dann Zwei Gänge, und achte auf den roten Zahn."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Kurbel, die Platte und die Lager, die die Wellen halten, die Größen und die Zähnezahl sind erfunden. Das Rad hat einfache, gerade Zähne, wie gezeichnet. Ein echtes Schneckenrad hat schräge, hohle Zähne, damit das Gewinde auf dem ganzen Zahn aufliegt. Die Schnecke mit zwei Gängen wurde zum Vergleich hinzugefügt.",
  values: {},
  text: "Schnecke (oder Schraube ohne Ende) und Schneckenrad. Sie bewirkt dasselbe wie die Nr. 29; und weil sie leichter zu bauen ist, wird sie häufiger verwendet."
});
