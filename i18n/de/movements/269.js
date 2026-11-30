M507.tr(269, {
  title: "Teilverzahnte Zahnstangen drehen ein Zahnrad",
  lede: "Ein Rahmen gleitet gleichmäßig in eine Richtung und dann zurück. Er hat kurze gezahnte Leisten an seinem oberen und unteren Rand, mit glatten Stücken dazwischen. Ein Zahnrad im Rahmen dreht sich in die eine Richtung, wenn eine obere Leiste es schiebt, und in die andere, wenn es eine untere tut.",
  alt: "Ein langer rechteckiger Rahmen mit einem Fenster, rechts offen zu einem Griff, der in einer flachen Platte endet. Kurze gezahnte Leisten sitzen verteilt am oberen und unteren Rand des Fensters. Ein rundes Zahnrad mit vier Speichen sitzt innen und greift in eine Leiste.",
  parts: {
    frame: { name: "Rahmen und Leisten", note: "Ein Rahmen, der sich gleichmäßig nach links und rechts verschiebt. Er hat kurze Leisten mit Zähnen, jede eine Zahnstange. Die Zähne bedecken nur einen Teil jeder Leiste." },
    gear: { name: "Zahnrad", note: "Ein Zahnrad mit Zähnen rundherum. Es bleibt an einer Stelle und dreht sich. Achte auf den roten Streifen, um zu sehen, in welche Richtung es geht." },
    handle: { name: "Griff", note: "Die Stange und die Platte rechts. Was hier schiebt, bewegt den Rahmen." }
  },
  speed: { label: "Rahmenhübe", unit: " pro Minute" },
  readouts: { x: "Rahmen", a: "Zahnrad" },
  how: [
    "Der Rahmen gleitet gleichmäßig dahin. Eine gezahnte Leiste am oberen Rand trifft auf das Zahnrad und schiebt seine Oberseite zur Seite, sodass sich das Zahnrad in eine Richtung dreht. Läuft die Leiste aus, bleibt das Zahnrad stehen.",
    "Als Nächstes erreicht eine gezahnte Leiste am unteren Rand das Zahnrad. Sie schiebt die Unterseite des Zahnrads in dieselbe Richtung, in die sich der Rahmen bewegt, also dreht sich das Zahnrad jetzt andersherum. Der Rahmen ändert sein Tempo nie. Nur die Leiste, die das Zahnrad berührt, wechselt.",
    "Achte auf den roten Streifen. Er dreht sich, hält an, dreht dann zurück, immer wieder. Die Leisten stehen weit genug auseinander, dass oben und unten das Zahnrad nie gleichzeitig berühren. Das würde es blockieren."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Das Zahnrad, die gezahnten Leisten und der Rahmen sind wie gezeichnet. Die Leisten stehen weiter auseinander als in der Zeichnung, damit oben und unten das Zahnrad nie gleichzeitig berühren. Die Platte dahinter, das Brett unter dem Rahmen, die Länge des Griffs, die Zahngrößen und die Länge des Hubs sind erfunden.",
  values: {},
  text: "Die fortgesetzte geradlinige Bewegung des Rahmens mit verstümmelten Zahnstangen gibt dem Stirnrad eine abwechselnde Drehbewegung."
});
