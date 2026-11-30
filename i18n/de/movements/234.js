M507.tr(234, {
  title: "Spindelhemmung",
  lede: "Ein Kronenrad mit Sägezähnen wird von einem Gewicht herumgezogen. Zwei kleine Lappen an einer schaukelnden Stange lassen es sich nur um einen Zahn auf einmal bewegen. Das ist die älteste Art der Uhrhemmung.",
  alt: "Ein Rad liegt flach auf einer aufrechten Welle, mit Sägezähnen, die rund um seinen Rand wie eine Krone aufstehen. Eine waagerechte Stange läuft dicht darüber, mit zwei flachen Lappen, die auf gegenüberliegenden Seiten des Rades in die Zähne hängen. Ein Balken mit einem Gewicht an jedem Ende sitzt quer an einem Ende der Stange und schwingt sie hin und her.",
  parts: {
    wheel: { name: "Kronenrad", note: "Seine Zähne stehen rund um den Rand wie die Spitzen einer Krone. Ein Gewicht, nicht gezeigt, versucht ständig, es zu drehen. Sieh zu, wie der rote Zahn Schritt für Schritt herumgeht." },
    verge: { name: "Stange und Lappen", note: "Die Stange heißt Spindel. Ihre beiden Lappen, Paletten genannt, stehen im Winkel zueinander und fangen die Zähne auf gegenüberliegenden Seiten des Rades." },
    bar: { name: "Schwingbalken", note: "Ein Balken mit einem Gewicht nahe jedem Ende, quer an der Stange befestigt. Er macht die Stange träge und gleichmäßig im Schwingen, wie die Unruh einer Uhr." }
  },
  controls: { r: { label: "Gewichte am Balken, Abstand von der Stange", presets: { "30": "Nah", "60": "Mitte", "90": "Weit" } } },
  readouts: { beat: "Schläge", swing: "Ausschlag" },
  how: [
    "Das Gewicht zieht das Kronenrad herum. Ein Zahn auf einer Seite des Rades drückt auf einen Lappen und schiebt ihn weg. Das dreht die Stange, darum schwingt der Lappen auf der anderen Seite nach unten in die dortigen Zähne.",
    "Der erste Lappen schwingt weit genug, dass sein Zahn am Ende vorbeirutscht. Das Rad springt vor, aber ein Zahn auf der anderen Seite landet sofort auf dem zweiten Lappen. Zähne auf gegenüberliegenden Seiten laufen in entgegengesetzte Richtungen, darum schiebt dieser Zahn die Stange in die andere Richtung zurück. Das Rad geht sogar ein wenig zurück, während die Stange langsamer wird. Jeder Stoß und jedes Rutschen ist ein Schlag, und das Rad kriecht bei je zwei Schlägen um einen Zahn weiter.",
    "Der Balken mit den Gewichten bestimmt, wie schnell die Stange schwingen kann. Weit außen liegende Gewichte machen sie träge beim Anlaufen und Anhalten, darum kommen die Schläge langsamer, und das Rad dreht sich langsamer. Probiere Nah aus, dann Weit, und zähle die Schläge."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt nur das Rad und die Stange mit ihren Lappen. Der Schwingbalken mit seinen Gewichten, die Pfosten, der Sockel und die Größen sind erfunden, und das Gewicht, das das Rad dreht, fehlt. Die Reibung, die den Ausschlag gleichmäßig hält, ist eine einfache Schätzung.",
  values: { " a min": " pro Minute" },
  text: "Stellt eine Spindelhemmung dar. Schwingt die Spindel S, erhält das Kronenrad eine aussetzende Drehbewegung."
});
