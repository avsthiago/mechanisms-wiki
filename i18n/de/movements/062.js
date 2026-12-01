M507.tr(62, {
  title: "Zwei Geschwindigkeiten mit veränderlichem Differential",
  lede: "Ein Riemen von einer Trommel kann eine Welle mit zwei Geschwindigkeiten drehen. Eine davon kommt über Zahnräder, die in einer Scheibe versteckt sind. Ein zweiter Riemen dreht eines dieser Räder und kann diese Geschwindigkeit so langsamer oder schneller machen.",
  alt: "Eine breite Trommel und eine kleine Scheibe auf einer oberen Welle. Die Trommel treibt einen Riemen an, der nach unten zu drei Scheiben auf einer tieferen Welle läuft, und die kleine Scheibe treibt einen zweiten Riemen zu einer vierten Scheibe an. Ein Teil des Kranzes der dritten Scheibe ist weggeschnitten und zeigt drei Kegelräder im Inneren. Eine Gabel hält den Riemen.",
  parts: {
    drive: { name: "Trommel und kleine Scheibe", note: "Eine breite Trommel und eine kleine Scheibe auf der oberen Welle, von einer Maschine gedreht. Die Trommel treibt den Riemen an. Die kleine Scheibe treibt den zweiten Riemen an." },
    shaft: { name: "Welle und mittlere Scheibe", note: "Die mittlere Scheibe sitzt fest auf der Welle. Ebenso ein Zahnrad mit schrägen Zähnen, ein Kegelrad, am Ende ihrer Nabe." },
    carrier: { name: "Rechte Scheibe", note: "Sie dreht sich lose auf der Welle. In ihr dreht sich ein kleines Kegelrad auf einem Stift, der seitlich heraussteht. Achte darauf, wie das kleine Rad zwischen den beiden großen abrollt." },
    third: { name: "Drittes Rad und Endscheibe", note: "Ein zweites großes Kegelrad, das sich lose auf der Welle dreht und dem ersten gegenübersteht. Es sitzt fest an der Endscheibe, der zweite Riemen dreht es also." },
    belt: { name: "Riemen, Gabel und Losscheibe", note: "Die Gabel schiebt den Riemen von Scheibe zu Scheibe. Die Losscheibe sitzt nicht fest auf der Welle. Der zweite Riemen kann offen oder gekreuzt laufen." }
  },
  controls: {
    band: { label: "Riemen auf", options: { loose: "Lose", mid: "Mitte", right: "Rechts" } },
    rb: { label: "Rechter Riemen", options: { open: "Offen", cross: "Gekreuzt" } }
  },
  closed: "Scheibe",
  readouts: { d: "Trommel", s: "Welle", t: "Drittes Rad" },
  how: [
    "Der Riemen läuft von der Trommel zu einer von drei Scheiben. Die Gabel schiebt ihn hinüber, während sich die Trommel weiterdreht. Auf der mittleren Scheibe dreht sich die Welle genauso schnell wie die Trommel, weil diese Scheibe fest auf ihr sitzt.",
    "Die rechte Scheibe trägt ein kleines Kegelrad auf einem Stift, zwischen zwei großen Kegelrädern. Ein großes Rad sitzt fest auf der Welle. Das andere, das dritte Rad, sitzt fest an der Endscheibe, die ein zweiter Riemen von der oberen Welle aus dreht. Stünde das dritte Rad still, würde sich die Welle doppelt so schnell drehen wie die rechte Scheibe.",
    "Bei einem offenen Riemen dreht sich das dritte Rad in dieselbe Richtung wie die Trommel, und seine Geschwindigkeit wird von dieser doppelten Geschwindigkeit abgezogen. Bei einem gekreuzten Riemen dreht es sich in die andere Richtung, und seine Geschwindigkeit wird dazugezählt. Lege den Riemen auf Rechts, probiere dann Offen und Gekreuzt aus und vergleiche die Geschwindigkeit der Welle. Wähle Geschlossen, um die Scheibe so zu sehen, wie sie von außen aussieht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung und Beschreibung nachgebaut. Seine gestrichelten Linien zeigen die Zahnräder, die in den Scheiben versteckt sind. Hier ist unter dem Riemen ein Teil des Kranzes der rechten Scheibe weggeschnitten, damit du sie sehen kannst. Die Größen, die Zähnezahlen, das Gestell und die Gabel sind erfunden. Brown zeichnet den Riemen auf der Losscheibe und den zweiten Riemen offen.",
  text: "Zur Übertragung zweier Geschwindigkeiten, von denen eine eine abweichende und veränderliche Bewegung ist. Dies ist dem vorigen sehr ähnlich, nur ist das dritte Kegelrad an einer vierten Scheibe rechts von den anderen dreien befestigt und wird durch ein Band von einer kleinen Scheibe auf der Welle darüber angetrieben. Liegt der linke Riemen auf der Scheibe, die das mittlere Kegelrad trägt, und dreht sich die Scheibe rechts in dieselbe Richtung, so muss der Betrag der Drehung des dritten Kegelrades von der doppelten Geschwindigkeit abgezogen werden, die die Welle hätte, wenn dieses Rad stillstünde. Wird dagegen der rechte Riemen gekreuzt, sodass er die Scheibe in die entgegengesetzte Richtung dreht, so muss dieser Betrag hinzugezählt werden."
});
