M507.tr(59, {
  title: "Zwei Geschwindigkeiten durch Zahnräder",
  lede: "Ein Riemen von einer Trommel kann eine Welle langsam, schnell oder gar nicht drehen. Du schiebst den Riemen nur seitlich auf eine andere Scheibe. Die Trommel oben dreht sich die ganze Zeit mit derselben Geschwindigkeit.",
  alt: "Eine Trommel oben treibt einen Riemen hinunter zu drei schmalen Scheiben nebeneinander. Die mittlere Scheibe ist an einer Welle mit einem kleinen Zahnrad an ihrem linken Ende befestigt. Die rechte Scheibe ist an einem Rohr mit einem großen Zahnrad an seinem rechten Ende befestigt. Diese Zahnräder greifen in ein großes und ein kleines Zahnrad auf einer unteren Welle. Eine Gabel hält den Riemen.",
  parts: {
    drive: { name: "Trommel", note: "Eine Trommel auf der oberen Welle, von einer Maschine gedreht. Sie ist breit genug für den Riemen in jeder Stellung." },
    slow: { name: "Hauptwelle", note: "Trägt die mittlere Scheibe und ein kleines Zahnrad an ihrem linken Ende. Das kleine Zahnrad dreht das große untere Zahnrad langsam." },
    fast: { name: "Rohr", note: "Ein Rohr, das sich auf der Hauptwelle dreht, Hohlwelle genannt. Es trägt die rechte Scheibe und ein großes Zahnrad an seinem rechten Ende." },
    out: { name: "Untere Welle", note: "Trägt links ein großes Zahnrad und rechts ein kleines. Ihre Geschwindigkeit hängt davon ab, auf welcher Scheibe der Riemen liegt." },
    belt: { name: "Riemen, Gabel und Losscheibe", note: "Die Gabel schiebt den Riemen von Scheibe zu Scheibe. Die Losscheibe ist nicht an ihrer Welle befestigt. Liegt der Riemen darauf, dreht sie sich allein." }
  },
  controls: { band: { label: "Riemen auf", options: { loose: "Lose", slow: "Langsam", fast: "Schnell" } } },
  readouts: { d: "Trommel", l: "Untere Welle" },
  how: [
    "Der Riemen läuft von der Trommel hinunter zu einer von drei Scheiben. Nur die Scheibe unter dem Riemen wird herumgezogen. Die Gabel schiebt den Riemen von einer Scheibe zur nächsten, während sich die Trommel weiterdreht.",
    "Die mittlere Scheibe ist an der Hauptwelle befestigt, die an ihrem linken Ende ein kleines Zahnrad hat. Die rechte Scheibe ist an einem Rohr um die Hauptwelle befestigt, mit einem großen Zahnrad an seinem rechten Ende. Ein kleines Zahnrad dreht ein großes unteres Zahnrad langsam. Ein großes Zahnrad dreht ein kleines unteres schnell.",
    "Beide Zahnradpaare sind immer im Eingriff. Wenn also ein Paar die untere Welle antreibt, dreht die untere Welle auch das andere obere Zahnrad. Probiere Langsam aus, dann Schnell, und achte auf die untere Welle. Ein Minuszeichen bedeutet, dass sie sich in die andere Richtung dreht als die Trommel."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung und Beschreibung nachgebaut. Die Größen, die Zähnezahlen, die Lager und das Gestell sind erfunden. Brown zeichnet den Riemen auf der Losscheibe; hier beginnt er auf der langsamen Scheibe, damit sich das Modell beim Öffnen bewegt. Brown zeigt nicht, wie der Riemen bewegt wird, deshalb wurde die gleitende Gabel hinzugefügt. Er sagt nicht, worauf sich die Losscheibe dreht; hier dreht sie sich frei auf der Hauptwelle.",
  values: {},
  text: "Zur Übertragung von zwei Geschwindigkeiten durch Zahnräder. Der Riemen ist auf der Losscheibe gezeigt, der linken der unteren drei. Die mittlere Scheibe ist auf derselben Welle wie das kleine Ritzel befestigt und die Scheibe rechts auf einer Hohlwelle, an deren Ende das große Stirnrad befestigt ist. Wenn der Riemen auf der mittleren Scheibe liegt, wird der Welle darunter eine langsame Bewegung übertragen; liegt er aber auf der rechten Scheibe, wird eine schnelle Geschwindigkeit gegeben, im Verhältnis zum Durchmesser der Zahnräder"
});
