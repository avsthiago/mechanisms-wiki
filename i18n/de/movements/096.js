M507.tr(96, {
  title: "Herzkurve",
  lede: "Eine herzförmige Platte dreht sich gleichmäßig schnell. Eine Rolle ruht auf ihrem Rand, schiebt eine Stange hinaus und lässt sie dann zurückkommen. Die Stange bewegt sich in jeder Richtung mit gleichbleibender Geschwindigkeit.",
  alt: "Eine flache herzförmige Platte auf einer Welle, mit der Spitze links und einer Einbuchtung rechts. Blasse gepunktete Kreise und Linien bedecken die Platte. Ein kleines Rad am Ende einer geraden Stange ruht in der Einbuchtung. Die Stange läuft nach rechts durch zwei Führungen, und eine Feder zieht sie zurück.",
  parts: {
    cam: { name: "Herzkurve", note: "Eine flache Platte in Herzform, die sich um ihre Mitte dreht. Nur ihren Rand berührt die Rolle." },
    roller: { name: "Rolle", note: "Ein kleines Rad am Ende der Stange. Es rollt am Rand der Kurvenscheibe entlang. Achte darauf: Es geht bei jeder Umdrehung einmal hinaus und zurück." },
    bar: { name: "Stange", note: "Sie gleitet geradeaus durch ihre Führungen. Sie geht hinaus und zurück, während die Rolle der Kurvenscheibe folgt." },
    spring: { name: "Feder", note: "Sie zieht die Stange zurück, damit die Rolle immer am Rand der Kurvenscheibe bleibt." }
  },
  controls: { size: { label: "Größe des Herzens", options: { "40": "Klein", "68": "Mittel", "90": "Groß" } } },
  readouts: { pos: "Lage der Stange", vel: "Geschwindigkeit der Stange" },
  how: [
    "Achte auf die Rolle. Sie beginnt in der Einbuchtung rechts, wo der Rand der Mitte am nächsten ist. Wenn sich die Kurvenscheibe dreht, rückt der Rand gleichmäßig und geradlinig weiter nach außen, und die Rolle wird hinausgeschoben. Eine halbe Umdrehung später erreicht die Spitze des Herzens die Rolle, und die Stange ist so weit draußen wie möglich.",
    "Dann kommt der Rand genauso gleichmäßig wieder nach innen, und die Feder zieht die Stange nach Hause. Hinaus und zurück dauern jeweils eine halbe Umdrehung, deshalb bewegt sich die Stange auf dem ganzen Weg gleich schnell. Sie kehrt nur an jedem Ende um. Die Anzeige der Geschwindigkeit bleibt gleich, nur das Vorzeichen wechselt.",
    "Die blassen Linien zeigen, wie Brown die Kurve zeichnet. Der Hub ist in gleiche Schritte geteilt, mit einem Kreis für jeden. Eine halbe Umdrehung ist in dieselbe Zahl gleicher Schritte geteilt, mit einer Linie für jeden. Die Kurve geht durch die Kreuzungen. Probiere Klein aus, dann Mittel und Groß. Ein größeres Herz gibt einen längeren Hub, deshalb ist die Stange bei gleicher Drehzahl schneller."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Rolle, die Stange, die Führungen, die Rückplatte und die Welle sind erfunden. Brown sagt nicht, was die Rolle auf der Kurvenscheibe hält, deshalb wurde eine Feder hinzugefügt. Der Rand der Kurvenscheibe ist so geformt, dass sich die Mitte der Rolle genau geradlinig mit gleichbleibender Geschwindigkeit bewegt. Die blassen Linien drehen sich mit der Kurvenscheibe. Die Wahl der Herzgröße wurde hinzugefügt, um zu zeigen, wie sich der Hub ändert.",
  text: "Eine Herzkurve. Die Drehung der herzförmigen Kurvenscheibe überträgt eine gleichförmige Hin-und-her-Bewegung auf die waagerechte Stange. Die gestrichelten Linien zeigen, wie die Kurve der Kurvenscheibe angerissen wird. Die Länge des Hubs wird in beliebig viele Teile geteilt, und vom Mittelpunkt aus werden durch diese Punkte eine Reihe konzentrischer Kreise gezogen. Der äußere Kreis wird dann in doppelt so viele Teile geteilt, und es werden Linien zum Mittelpunkt gezogen. Die Kurve wird dann durch die Schnittpunkte der konzentrischen Kreise und der strahlenförmigen Linien gezeichnet."
});
