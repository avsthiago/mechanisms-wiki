M507.tr(445, {
  title: "Schwingende Wassersäule",
  lede: "Wasser fällt aus einem kleinen Rohr auf eine runde Platte in einem weiteren Rohr. Nichts darin bewegt sich, und doch pocht das Wasser von selbst. Jeder Schlag hebt das Wasser im kleinen Rohr über den Behälter, aus dem es kam.",
  alt: "Zeichnung im Schnitt. Ein Kanal von links endet in einem kleinen, senkrechten Rohr mit einem runden Loch im Boden. Ein Strahl fällt aus dem Loch in ein weiteres Rohr darunter. Er breitet sich über einer runden Platte auf einem Stiel aus und fließt rundum über ihren Rand in ein Becken, das nach rechts abläuft.",
  parts: {
    upper: { name: "Kanal und oberes Rohr", note: "Bringt Wasser aus dem Behälter. Das kleine Rohr an seinem Ende hat ein rundes Loch im Boden." },
    lower: { name: "Unteres Rohr", note: "Ein weiteres Rohr mit einem Loch in der Oberseite, unter dem Loch darüber. Das Wasser verlässt es unten rechts." },
    plate: { name: "Runde Platte", note: "Sie liegt unter dem fallenden Strahl. Wasser türmt sich auf ihr zu einem Kegel, bis der Kegel das Loch darüber erreicht. Der rote Fleck markiert ihren Rand." }
  },
  controls: { sup: { label: "Wasserzufuhr", options: { low: "Klein", medium: "Mittel", high: "Groß" } } },
  speed: { label: "Zeitgeschwindigkeit" },
  closed: "Rohre",
  readouts: { col: "Säule", cone: "Kegel", cyc: "Schläge" },
  how: [
    "Wasser läuft durch den Kanal und fällt durch das Loch im kleinen Rohr. Es landet auf der runden Platte und breitet sich aus wie ein Schirm. Rundum gießt es über den Rand in das Becken darunter.",
    "Das fallende Wasser türmt sich langsam auf der Platte zu einem Kegel. Der Kegel wird hoch und schmal, bis er ins Loch reicht und es verstopft. Das Wasser im langen Kanal bewegt sich noch, also staut es sich im kleinen Rohr, höher als der Behälter. Dann sprengt sein Gewicht den Kegel, der Strahl fällt wieder, und ein neuer Schlag beginnt.",
    "Achte darauf, wie die Anzeige der Säule jedes Mal über null steigt, wenn das Loch verstopft ist. Probiere eine kleine Zufuhr aus, dann eine große, und vergleiche die Schläge. Wähle Geschlossen, um die Rohre so zu sehen, wie sie von außen aussehen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnungen und Beschreibung nachgebaut. Die Rohre sind eckig gezeichnet und in der Mitte aufgeschnitten, und der Stiel unter der Platte ist erfunden. Wie schnell der Kegel wächst und wie viel er zurückhalten kann, bevor er birst, ist so gewählt, dass der Schlag funktioniert. Brown nennt keine Zahlen. Das Steigen und Sinken des Wassers im Kanal ist aus seinem Gewicht und seiner Geschwindigkeit berechnet. Die Form des Kegels und das Spritzen oben am kleinen Rohr sind so gezeichnet, dass sie Browns Figuren ähneln.",
  values: { " a min": " pro Minute" },
  text: "D'Ectols schwingende Säule, um einen Teil eines gegebenen Wassergefälles über den Spiegel des Behälters oder des Oberwassers zu heben, mittels einer Maschine, deren Teile alle völlig feststehen. Sie besteht aus einem oberen, kleineren Rohr, das ständig mit Wasser gespeist wird, und einem unteren, größeren Rohr, das unten mit einer kreisrunden Platte versehen ist, die gleichachsig mit der Öffnung liegt, die den Strahl aus dem oberen Rohr aufnimmt. Lässt man das Wasser herabfallen, wie in 445 gezeigt, bildet es sich allmählich zu einem Kegel auf der kreisrunden Platte, wie in 446 gezeigt. Dieser Kegel ragt in das kleinere Rohr hinein und hemmt so den Wasserfluss nach unten. Da die gleichmäßige Zufuhr von oben anhält, steigt die Säule im oberen Rohr, bis der Kegel auf der kreisrunden Platte nachgibt. Dieser Vorgang erneuert sich periodisch und wird durch die Zufuhr des Wassers geregelt."
});
