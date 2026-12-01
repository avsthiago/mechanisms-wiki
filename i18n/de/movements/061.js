M507.tr(61, {
  title: "Zwei Geschwindigkeiten durch Differentialgetriebe",
  lede: "Ein Riemen von einer Trommel kann eine Welle mit zwei Geschwindigkeiten drehen. Auf der einen Scheibe dreht sich die Welle so schnell wie die Trommel. Auf der nächsten drehen Zahnräder, die in der Scheibe versteckt sind, sie doppelt so schnell.",
  alt: "Eine breite Trommel oben treibt einen Riemen an, der nach unten zu drei Scheiben auf einer tieferen Welle läuft. Ein Teil des Kranzes der rechten Scheibe ist weggeschnitten und zeigt drei Kegelräder im Inneren. Ein Band mit einem hängenden Gewicht umfasst daneben eine kleine Trommel. Eine Gabel hält den Riemen.",
  parts: {
    drive: { name: "Trommel", note: "Eine breite Trommel auf der oberen Welle, von einer Maschine gedreht. Sie ist breit genug für den Riemen in jeder Stellung." },
    shaft: { name: "Welle und mittlere Scheibe", note: "Die mittlere Scheibe sitzt fest auf der Welle. Ebenso ein Zahnrad mit schrägen Zähnen, ein Kegelrad, am Ende ihrer Nabe." },
    carrier: { name: "Rechte Scheibe", note: "Sie dreht sich lose auf der Welle. In ihr dreht sich ein kleines Kegelrad auf einem Stift, der seitlich heraussteht. Achte darauf, wie das kleine Rad zwischen den beiden großen abrollt." },
    held: { name: "Festgehaltenes Rad", note: "Ein zweites großes Kegelrad, das sich lose auf der Welle dreht und dem ersten gegenübersteht. Die kleine Trommel daneben gehört dazu. Die Bremse hält es fest." },
    brake: { name: "Bremsband und Gewicht", note: "Ein Band liegt über der kleinen Trommel und ist hinten festgebunden. Das Gewicht zieht es straff. Es hält das Rad nur durch Reibung, das Rad kann also rutschen." },
    belt: { name: "Riemen, Gabel und Losscheibe", note: "Die Gabel schiebt den Riemen von Scheibe zu Scheibe. Die Losscheibe sitzt nicht fest auf der Welle. Liegt der Riemen auf ihr, dreht sie sich allein." }
  },
  controls: { band: { label: "Riemen auf", options: { loose: "Lose", mid: "Mitte", right: "Rechts" } } },
  closed: "Scheibe",
  readouts: { d: "Trommel", s: "Welle" },
  how: [
    "Der Riemen läuft von der Trommel zu einer von drei Scheiben. Die Gabel schiebt ihn hinüber, während sich die Trommel weiterdreht. Auf der mittleren Scheibe dreht sich die Welle genauso schnell wie die Trommel, weil diese Scheibe fest auf ihr sitzt.",
    "Die rechte Scheibe trägt ein kleines Kegelrad auf einem Stift. Es sitzt zwischen zwei großen Kegelrädern. Eines sitzt fest auf der Welle. Das andere wird von einer Bremse festgehalten. Wenn sich die Scheibe dreht, wird das kleine Rad herumgetragen und rollt auf dem festgehaltenen Rad ab, es dreht sich also. Das Herumtragen dreht das Rad der Welle einmal. Die Drehung fügt eine zweite Umdrehung hinzu. So dreht sich die Welle zweimal bei jeder Umdrehung der Scheibe.",
    "Die Bremse hält nur durch Reibung. Wenn die Welle plötzlich schneller werden muss, wird das festgehaltene Rad hart gestoßen und rutscht ein Stück vor, dann steht es wieder still. So bleibt den Zahnrädern ein Ruck erspart. Probiere Mitte aus, dann Rechts, und sieh zu, wie sich die Geschwindigkeit der Welle verdoppelt, während das festgehaltene Rad einen kleinen Satz macht. Wähle Geschlossen, um die Scheibe so zu sehen, wie sie von außen aussieht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung und Beschreibung nachgebaut. Seine gestrichelten Linien zeigen die Zahnräder, die in den Scheiben versteckt sind. Hier ist unter dem Riemen ein Teil des Kranzes der rechten Scheibe weggeschnitten, damit du sie sehen kannst. Die Größen, die Zähnezahlen, das Gestell und die Gabel sind erfunden. Brown zeichnet den Riemen auf der Losscheibe. Wie fest die Bremse greift und wie schwer die Welle ist, ist ebenfalls erfunden.",
  text: "Zur Übertragung zweier Geschwindigkeiten, von denen eine eine Differentialbewegung ist. Das Band ist auf einer Losscheibe der unteren Welle dargestellt. Die mittlere Scheibe sitzt fest auf der genannten Welle und hat ein kleines Kegelrad an ihrer Nabe befestigt. Die Scheibe rechts, die wie die links lose auf der Welle sitzt, trägt quer ein weiteres Kegelrad. Ein drittes Kegelrad, lose auf der Welle, wird von einem Reibband gehalten, das am Ende beschwert ist. Wird das Band auf die mittlere Scheibe gelegt, so ergibt sich eine einfache Bewegung, wird es aber auf die rechte Scheibe gelegt, so erhält die Welle die doppelte Geschwindigkeit. Das Reibband oder die Bremse am dritten Kegelrad soll es bei einem plötzlichen Geschwindigkeitswechsel ein wenig rutschen lassen."
});
