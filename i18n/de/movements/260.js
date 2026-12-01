M507.tr(260, {
  title: "Differential-Schraubenantrieb",
  lede: "Eine Schraube und ihre Mutter werden beide gedreht, jede von einem eigenen Zahnrad, in dieselbe Richtung. Drehen sie sich gleich schnell, bleibt die Schraube an ihrem Platz. Dreht sich eine etwas schneller, kriecht die Schraube sehr langsam und mit großer Kraft weiter.",
  alt: "Ein langes dünnes Ritzel auf einer oberen Welle treibt ein großes Zahnrad auf einer unteren Welle an. Ein kleineres Ritzel auf derselben oberen Welle treibt ein zweites großes Zahnrad an. Eine Schraube läuft vom ersten Zahnrad durch die Nabe des zweiten Zahnrads und durch einen kurzen Ständer.",
  parts: {
    drive: { name: "Antriebswelle", note: "Die obere Welle mit zwei kleinen Zahnrädern, Ritzel genannt. Das lange Ritzel dreht das Schraubenrad und das kurze das Mutterrad." },
    dw: { name: "Schraubenrad", note: "An der Schraube befestigt, sodass sich beide zusammen drehen. Es gleitet am langen Ritzel entlang, wenn sich die Schraube bewegt." },
    screw: { name: "Schraube", note: "Dreht sich mit dem Schraubenrad und läuft durch die Mutter. Achte darauf, wie sie in den kurzen Ständer hinein- oder herauskriecht." },
    ew: { name: "Mutterrad", note: "Seine Nabe ist die Mutter. Sie dreht sich im kurzen Ständer, kann sich aber nicht seitlich bewegen." }
  },
  controls: { set: { label: "Zahnraddrehzahlen", options: { same: "Gleich", near: "Fast gleich", far: "Weit auseinander" } } },
  speed: { label: "Antriebswelle" },
  readouts: { d: "Schraubenrad", e: "Mutterrad", x: "Schraube" },
  how: [
    "Die obere Welle dreht beide großen Zahnräder in dieselbe Richtung. Das eine Zahnrad hält die Schraube. Das andere hält die Mutter, sodass sich die Mutter um die Schraube dreht.",
    "Eine Schraube wandert nur dann durch ihre Mutter, wenn sich eine schneller dreht als die andere. Drehen sich beide gleich schnell, drehen sie sich wie ein einziges Stück, und die Schraube bleibt, wo sie ist. Gewinnt die Mutter bei jeder Umdrehung ein wenig, bewegt sich die Schraube um dieses kleine Stück. Die Schraube bewegt sich also um den Unterschied der Drehzahlen, nicht um die Drehzahl selbst.",
    "Probiere Gleich, und die Schraube steht still, während sich alles dreht. Probiere dann Fast gleich und Weit auseinander und vergleiche, wie schnell die Schraube kriecht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Größen, die Zahnzahlen und der Gewindeabstand sind erfunden. Der Sockel und die Halterung hinten, die das rechte Ende der oberen Welle hält, wurden dazugefügt; Brown lässt dieses Ende lose. Eine Schraube kann nur eine begrenzte Strecke wandern, also dreht das Modell die Antriebswelle an jedem Ende des Wegs andersherum.",
  values: {},
  text: "Ein Differentialgetriebe. Die Schraube C läuft in einer Mutter, die an der Nabe des Rads E befestigt ist; die Mutter kann sich in einem Lager im kürzeren Ständer drehen, wird aber vom Lager an jeder seitlichen Bewegung gehindert. Die Schraubenwelle ist im Rad D befestigt. Die Antriebswelle A trägt zwei Ritzel F und B. Wären diese Ritzel so bemessen, dass sie die beiden Räder D und E mit gleicher Geschwindigkeit drehten, so bliebe die Schraube in Ruhe; da die Räder aber mit ungleichen Geschwindigkeiten angetrieben werden, wandert die Schraube entsprechend dem Unterschied der Geschwindigkeiten."
});
