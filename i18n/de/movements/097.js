M507.tr(97, {
  title: "Herzkurve mit Nut",
  lede: "In eine sich drehende Scheibe ist eine herzförmige Nut geschnitten, und ein Stift an einer Stange läuft in der Nut. Die Nut schiebt die Stange hinaus und zieht sie zurück, in jeder Richtung mit gleichbleibender Geschwindigkeit. Eine Feder ist nicht nötig.",
  alt: "Eine runde Scheibe auf einer Welle mit einer herzförmigen Rinne in ihrer Fläche, die Spitze des Herzens links. Ein kleiner Stift läuft in der Rinne, an der Einbuchtung rechts. Der Stift sitzt am Ende einer geraden Stange, die nach rechts durch zwei Führungen läuft.",
  parts: {
    cam: { name: "Scheibe mit Nut", note: "Eine runde Scheibe mit einer herzförmigen Rinne in ihrer Fläche. Nur die Rinne bewegt die Stange." },
    pin: { name: "Stift", note: "Ein kurzer Stift, der in die Nut passt und darin entlanggleitet. Achte darauf: Er geht bei jeder Umdrehung einmal hinaus und zurück." },
    bar: { name: "Stange", note: "Sie gleitet geradeaus durch ihre Führungen. Der Stift nimmt sie hinaus und zurück mit." }
  },
  controls: { size: { label: "Größe des Herzens", options: { "40": "Klein", "68": "Mittel", "90": "Groß" } } },
  readouts: { pos: "Lage der Stange", vel: "Geschwindigkeit der Stange" },
  how: [
    "Achte auf den Stift. Er beginnt in der Einbuchtung rechts, wo die Nut der Mitte am nächsten ist. Wenn sich die Scheibe dreht, läuft die Nut gleichmäßig und geradlinig weiter nach außen. Ihre Wand schiebt den Stift, und der Stift schiebt die Stange. Eine halbe Umdrehung später erreicht die Spitze des Herzens den Stift, und die Stange ist so weit draußen wie möglich.",
    "Dann kommt die Nut genauso gleichmäßig wieder nach innen. Jetzt schiebt die andere Wand der Nut den Stift zurück und zieht die Stange nach Hause. Eine einfache Kurvenscheibe braucht dafür eine Feder, aber hier kann der Stift die Nut nicht verlassen. Die Stange bewegt sich auf dem ganzen Weg gleich schnell und kehrt nur an jedem Ende um. Die Anzeige der Geschwindigkeit bleibt gleich, nur das Vorzeichen wechselt.",
    "Die Form ist dasselbe Herz wie bei einer einfachen Kurvenscheibe, mit der Nut entlang ihrer Mitte. Probiere Klein aus, dann Mittel und Groß. Ein größeres Herz gibt einen längeren Hub, deshalb ist die Stange bei gleicher Drehzahl schneller."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Der Stift, die Stange, die Führungen, die Rückplatte und die Welle sind erfunden, ebenso die Tiefe der Nut. Die Nut ist so geformt, dass sich die Mitte des Stifts genau geradlinig mit gleichbleibender Geschwindigkeit bewegt. Die Wahl der Herzgröße wurde hinzugefügt, um zu zeigen, wie sich der Hub ändert.",
  text: "Dies ist eine Herzkurve, ähnlich wie bei 96, nur mit einer Nut."
});
