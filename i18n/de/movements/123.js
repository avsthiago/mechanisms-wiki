M507.tr(123, {
  title: "Doppelzahnstange und Zahnsegmente",
  lede: "Ein Rahmen mit einer Zahnstange auf jeder Seite gleitet auf und ab. Zwei Halbräder werden abwechselnd von den Stangen geschoben und drehen ein Mittelrad. Das Mittelrad läuft immer in dieselbe Richtung, so wird gerades Schieben und Ziehen zu gleichmäßigem Drehen.",
  alt: "Ein hoher Rahmen mit einer Zahnstange an jeder Seite steht in der Mitte. Links und rechts davon liegt ein Halbrad mit Zähnen am gebogenen Rand. Hinter jedem Halbrad sitzt ein kleines Zahnrad, und beide kleinen Räder berühren ein größeres Mittelrad, das man durch die Lücke zwischen den Stangen sieht.",
  parts: {
    frame: { name: "Doppelzahnstange", note: "Ein Rahmen mit einer Zahnstange auf jeder Seite. Er gleitet auf und ab. Achte auf den roten Block daran." },
    sector: { name: "Zahnsegmente", note: "Zwei Scheiben eines Rads mit Zähnen am gebogenen Rand, Segmente genannt. Hinter jedem sitzt ein kleines Zahnrad fest. Beide drehen sich immer in dieselbe Richtung." },
    centre: { name: "Mittelrad", note: "Der Abtrieb. Es sitzt hinter dem Rahmen und wird von den zwei kleinen Rädern gedreht. Der rote Streifen zeigt, dass es immer in dieselbe Richtung läuft." }
  },
  speed: { label: "Auf und ab", unit: " pro Minute" },
  readouts: { y: "Rahmen", who: "Schiebt", out: "Mittelrad" },
  viewLabels: { "3d": "3D", front: "Vorne", side: "Seite" },
  how: [
    "Der Rahmen gleitet auf und ab. Seine zwei Zahnstangen liegen vor zwei Halbrädern, eines auf jeder Seite. Ein Halbrad hat nur auf einem Teil seines gebogenen Rands Zähne, es greift also einen Teil jeder Umdrehung in eine Stange und lässt dann los.",
    "Steigt der Rahmen, wird das linke Halbrad gedreht. Seine Zähne laufen aus, und der Rahmen hält kurz an. Dann trifft der erste Zahn des rechten Halbrads die andere Stange, und der Rahmen beginnt zu sinken. Jetzt wird das rechte Halbrad in dieselbe Richtung gedreht. Ein kleines Zahnrad hinter jedem Halbrad dreht das Mittelrad, das also nie anhält und nie zurückläuft.",
    "Stell die Geschwindigkeit ganz niedrig. Folge dem roten Block, wenn der Rahmen auf und ab geht, und achte auf den roten Streifen am Mittelrad. Der Rahmen wechselt jedes Mal die Richtung, aber der Streifen nie."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die zwei Anschläge an der Zahnstange und das gebogene Stück am Mittelrad sind weggelassen. Hier hält das Mittelrad die beiden Halbräder im Gleichschritt, und die Zähne sind rechnerisch ausgerichtet, damit jedes Halbrad seine Stange erst trifft, wenn das andere losgelassen hat. Der Ständer, die Führungsblöcke, die Endstangen, die Maße und die Zähnezahlen sind erfunden. Der Rahmen hält an jedem Ende augenblicklich an und kehrt um, was eine echte Maschine nur mit einem schweren Schwungrad schaffen würde. An den Enden jedes Halbrads fehlen Zähne, damit sie nie mit den Stangen zusammenstoßen.",
  values: { "Left": "Links", "Right": "Rechts" },
  text: "Als Ersatz für die Kurbel gedacht. Die hin und her gehende geradlinige Bewegung der Doppelzahnstange gibt dem Mittelrad eine stetige Drehbewegung. Die Zähne der Zahnstange wirken auf die der beiden halbkreisförmigen Zahnsegmente, und die an den Segmenten befestigten Stirnräder treiben das Mittelrad an. Die beiden Anschläge an der Zahnstange, die gestrichelt gezeigt sind, werden vom gebogenen Stück am Mittelrad erfasst und bringen die Zahnsegmente abwechselnd mit der Doppelzahnstange in Eingriff."
});
