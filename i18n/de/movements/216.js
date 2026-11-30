M507.tr(216, {
  title: "Innen- und Außenrad mit Teilverzahnung",
  lede: "Ein großer Ring mit Zähnen innen und ein inneres Zahnrad mit Zähnen außen sind fest verbunden und drehen sich gleichmäßig. Abwechselnd treiben sie ein kleines Zahnrad an. Das kleine Rad läuft langsam in eine Richtung, dann schnell zurück.",
  alt: "Ein großer aufrechter Ring mit Zähnen auf der Innenseite seiner oberen Hälfte. In seiner Mitte sitzt ein inneres Zahnrad mit Zähnen nur auf der unteren Hälfte. Ein kleines Zahnrad unterhalb der Mitte greift in das innere Rad und wiederum in den Ring. Eine Kurbel dreht Ring und inneres Rad zusammen.",
  parts: {
    ring: { name: "Hohlrad", note: "Ein großer Ring mit Zähnen innen auf nur der Hälfte seines Randes. Er ist mit dem inneren Zahnrad verbunden, und die Kurbel dreht beide zusammen." },
    wheel: { name: "Inneres Zahnrad", note: "Ein Zahnrad mit Zähnen auf nur der Hälfte seines Randes. Es sitzt in der Mitte des Rings und dreht sich mit ihm." },
    pinion: { name: "Ritzel", note: "Das kleine Zahnrad, das angetrieben wird, erst vom inneren Rad und dann vom Ring. Achte darauf, wie sein roter Streifen die Richtung wechselt." },
    crank: { name: "Kurbel", note: "Der Griff, der Ring und inneres Rad dreht. In einer echten Maschine würde das ein Motor tun." }
  },
  controls: { teeth: { label: "Zähne", options: { half: "Halb und halb", equal: "Gleich viele" } } },
  readouts: { out: "Ritzel", turns: "Weg" },
  how: [
    "Dreh die Kurbel, und Ring und inneres Rad drehen sich zusammen. Das Ritzel sitzt dazwischen. Zu jedem Zeitpunkt hat nur eines von beiden Zähne am Ritzel. Erreichen die Zähne des inneren Rades das Ritzel, dreht es sich langsam entgegengesetzt zum inneren Rad.",
    "Kommen die Zähne des Rings herum, dreht sich das Ritzel in dieselbe Richtung wie der Ring, und viel schneller. Seine Zähne liegen weit von der Mitte, bewegen sich daher schnell und schieben das Ritzel rasch herum. Das Ritzel läuft langsam in die eine Richtung, dann schnell in die andere.",
    "Bei Halb und halb, wie Brown es zeichnete, lässt der Ring mehr Zähne vorbei als das innere Rad. Darum geht das Ritzel weiter zurück, als es vorwärts ging, und wandert in eine Richtung herum. Probiere Gleich viele aus und sieh, wie die Anzeige Weg jedes Mal auf null zurückkehrt."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Kurbel, die Scheibe hinter dem Ring, die Platte, der Pfosten, der das Ritzel hält, die Größen und die Zähnezahlen sind erfunden. Die Zähne an den Enden beider Teilverzahnungen sind zu Stummeln abgeschnitten. Sonst würde das Ritzel dagegenstoßen, wenn es die Richtung wechselt. Die Wahl Gleich viele wurde hinzugefügt: Sie gibt dem Ring weniger Zähne und dem inneren Rad mehr, sodass das Ritzel hin und her schwingt, statt herumzuwandern.",
  values: { " turns": " Umdrehungen" },
  text: "Die äußeren und inneren Teilzahnräder greifen abwechselnd in das Ritzel und erzeugen eine langsame Vorwärts- und eine schnelle Rückwärtsbewegung."
});
