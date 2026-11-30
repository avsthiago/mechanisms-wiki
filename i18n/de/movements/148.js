M507.tr(148, {
  title: "Zahnräder lassen eine Kurbel wippen",
  lede: "Ein kleines Zahnrad dreht ein großes Speichenrad. Ein Stift am großen Rad schiebt ein Glied, und das Glied lässt einen langen Arm hin und her schwingen. Die Räder laufen nur rund, aber der Arm wippt hin und her. Eine solche Wippbewegung ist nützlich, wo sich ein Hebel auf und ab bewegen muss.",
  alt: "Ein kleines Zahnrad links greift in den Rand eines großen Speichenrads. Ein Stift nahe der Mitte des großen Rads hält ein kurzes Glied. Das Glied verbindet einen langen Arm, der zu einem Pfosten rechts reicht, wo er schwenkt.",
  parts: {
    drive: { name: "Antriebsrad", note: "Es wird von außen gedreht. Seine Zähne schieben die Zähne des großen Rads. Achte auf den roten Streifen, dann siehst du, wie es sich dreht." },
    driven: { name: "Angetriebenes Rad", note: "Es dreht sich langsam in die andere Richtung. Ein Stift auf seiner Fläche läuft im Kreis und nimmt das Glied mit." },
    link: { name: "Kurbelzapfen und Glied", note: "Der Stift ist am großen Rad befestigt. Das kurze Glied verbindet ihn mit dem Ende des langen Arms." },
    rocker: { name: "Schwingarm", note: "Der lange Arm. Ein Ende dreht sich auf einem Pfosten rechts. Er kann sich nicht ganz herumdrehen, also schwingt er auf und ab." }
  },
  controls: { pin: { label: "Stelle des Kurbelzapfens", options: { "36": "Nahe der Mitte", "52": "In der Mitte", "68": "Nahe am Rand" } } },
  readouts: { in: "Antriebsrad", out: "Angetriebenes Rad", arm: "Ausschlag des Arms" },
  how: [
    "Das kleine Zahnrad dreht das große. Der Stift am großen Rad läuft im Kreis und schiebt das Glied. Das Glied schiebt das Ende des langen Arms. Der Arm ist an einem Ende festgehalten, er schwingt also auf und ab.",
    "Das große Rad läuft immer wieder herum, immer in dieselbe Richtung. Der Arm läuft nie herum. Er schwingt nach oben, dann nach unten, dann wieder nach oben, einmal pro Umdrehung des großen Rads. In der Mitte jedes Ausschlags ist der Arm am schnellsten und oben und unten bleibt er einen Augenblick stehen.",
    "Probiere die drei Stellen für den Stift aus. Achte darauf, wie stark der Arm ausschlägt, und lies den Ausschlag im Kasten oben ab."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Platte hinter den Rädern, der Sockel, der Pfosten für den Arm, die Zähnezahlen und die Dicke jedes Teils sind erfunden. Brown zeichnet eine ovale Nut im großen Rad, und sein Glied ist kürzer. Die Nut wurde weggelassen, und das Glied wurde etwas länger gemacht, damit sich das große Rad ganz herumdrehen kann. Die Wahl der Stelle des Stifts wurde ergänzt, um zu zeigen, was sie verändert.",
  text: "Die stetige Kreisbewegung der Stirnräder erzeugt eine wechselnde Kreisbewegung der Kurbel, die am größeren Rad befestigt ist."
});
