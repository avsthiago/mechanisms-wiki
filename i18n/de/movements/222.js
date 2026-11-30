M507.tr(222, {
  title: "Exzenterrad und Ritzel an der Lasche",
  lede: "Ein rundes Zahnrad dreht sich auf einer Welle, die neben seiner Mitte sitzt, und taumelt darum. Ein kleines Zahnrad, das Ritzel, sitzt auf einem schwingenden Arm und bleibt im Eingriff, gehalten von einer Lasche zur Mitte des Rades. Das Ritzel treibt ein zweites Zahnrad an, das sich mit wechselnder Geschwindigkeit dreht.",
  alt: "Drei Stirnräder. Oben links ein Zahnrad, rechts daneben ein kleineres Ritzel und darunter ein Zahnrad, dessen Welle neben seiner Mitte sitzt. Ein Arm verbindet die Mitte dieses Zahnrads mit der Mitte des Ritzels, und eine Lasche verbindet die Mitte des Ritzels mit der Mitte des unteren Zahnrads.",
  parts: {
    drive: { name: "Antriebsrad", note: "Das treibende Zahnrad. Es ist rund, aber seine Welle geht neben der Mitte hindurch, darum läuft seine Mitte auf einem kleinen Kreis." },
    pinion: { name: "Ritzel", note: "Das kleine Zahnrad zwischen den anderen beiden. Es greift in beide und gibt die Drehung an das angetriebene Rad weiter." },
    wheel: { name: "Angetriebenes Zahnrad", note: "Das Zahnrad, das angetrieben wird. Seine Welle bewegt sich nicht. Achte auf seine rote Markierung: Sie eilt voraus und bleibt zurück." },
    arm: { name: "Schwingarm", note: "Er hängt an der Welle des angetriebenen Rades und trägt das Ritzel. Er hält das Ritzel im Eingriff mit dem angetriebenen Rad." },
    link: { name: "Lasche", note: "Ein Stab von der Achse des Ritzels zu einem Zapfen in der Mitte des Antriebsrades. Er hält das Ritzel im Eingriff mit diesem Rad." }
  },
  controls: { off: { label: "Welle neben der Mitte", unit: "% vom Radius", presets: { "0": "Mittig", "20": "Ein wenig", "40": "Wie gezeichnet" } } },
  readouts: { in: "Antrieb", out: "Abtrieb" },
  how: [
    "Das Antriebsrad ist rund, aber seine Welle sitzt nicht in der Mitte. Beim Drehen läuft seine Mitte auf einem kleinen Kreis, und seine Zähne kommen näher und gehen weiter weg. Das Ritzel muss folgen. Es sitzt auf einem Arm, der um die Welle des angetriebenen Rades schwingt.",
    "Eine Lasche verbindet die Mitte des Ritzels mit einem Zapfen in der Mitte des Antriebsrades. Die Lasche ändert ihre Länge nie, darum bleiben die beiden Räder immer im richtigen Abstand. Die Zähne können weder zu tief eingreifen noch auseinanderrutschen. Trifft die ferne Seite des Zahnrads auf das Ritzel, bewegen sich seine Zähne schnell, und das angetriebene Rad eilt voraus. Auf der nahen Seite bleibt es zurück.",
    "Verschiebe den Regler Welle neben der Mitte. Bei Mittig dreht sich das angetriebene Rad gleichmäßig. Probiere Ein wenig aus, dann Wie gezeichnet, und sieh, wie die Anzeige Abtrieb stärker schwankt."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Platte, die Wellen, die Größen und die Zähnezahlen sind erfunden. Der Regler wurde hinzugefügt. Er verschiebt den Sitz der Welle im Zahnrad, um zu zeigen, was die Versetzung bewirkt.",
  values: {},
  text: "Wenn man für das im letzten Bild beschriebene Exzenterrad ein gewöhnliches Stirnrad verwendet, das sich um einen außermittigen Drehpunkt bewegt, so hält eine einfache Lasche, die die Mitte des Rades mit der Mitte des Ritzels verbindet, mit dem es kämmt, die richtige Teilung der Zähne auf einfachere Weise aufrecht als die Nut."
});
