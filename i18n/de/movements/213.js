M507.tr(213, {
  title: "Uhrenstopp, zweite Art",
  lede: "Eine Sperre, die eine Uhrfeder nur um eine bestimmte Zahl von Umdrehungen aufziehen lässt und dann den Schlüssel blockiert. Ein Stift am Aufzugsrad schiebt ein Stoppad pro Umdrehung um einen Zahn weiter. Das Stoppad hat nur wenige Zähne, und sein glatter Rand hält den Stift auf.",
  alt: "Oben ein Ring mit einem schmalen Einschnitt vom oberen Rand in die Mitte und einer kurzen Reihe eckiger Zähne am unteren Rand. Darunter ein Rad mit Sägezähnen rundherum und einem Vierkant am Ende seiner Welle. Ein kleiner roter Stift am unteren Rad sitzt in einer Lücke zwischen zwei Zähnen des Rings.",
  parts: {
    drive: { name: "Sperrrad", note: "Das Rad auf der Federwelle, vom Schlüssel gedreht. Seine Sägezähne sind für die Klinke, die die Feder hält und hier nicht gezeigt ist. Achte auf den roten Stift auf seiner Fläche." },
    driven: { name: "Stoppad", note: "Ein Ring mit einer kurzen Zahnreihe auf einem Teil seines Randes. Der übrige Rand ist glatt. Durch den Einschnitt in die Mitte klemmt er sich fest auf seinen runden Bolzen." },
    crank: { name: "Aufzugsschlüssel", note: "Der Schlüssel, mit dem die Uhr aufgezogen wird. Er sitzt auf dem Vierkant der Welle." }
  },
  readouts: { wound: "Aufgezogen", state: "Schlüssel" },
  how: [
    "Dreh den Schlüssel, und das untere Rad dreht sich mit. Bei jeder Umdrehung taucht sein Stift einmal in eine Lücke zwischen zwei Zähnen des Rings. Er schiebt den Ring um einen Zahn weiter und hebt sich wieder heraus. Die übrige Zeit bleibt der Ring dort, wo er stehen geblieben ist.",
    "Der Ring hat nur wenige Lücken. Ist die letzte vorbei, trifft der Stift statt auf eine Lücke auf den glatten Rand des Rings. Er drückt dann genau auf die Mitte des Rings zu, und das kann ihn nicht drehen. Also bleibt der Schlüssel stehen.",
    "Lass es laufen und sieh zu, wie die Umdrehungen hochzählen, bis der Schlüssel anhält. Dann dreht er sich in die andere Richtung zurück, wenn sich die Feder entspannt, und der glatte Rand auf der anderen Seite hält ihn wieder an. Zähle die Umdrehungen zwischen den beiden Anschlägen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown nennt es nur eine andere Art von Stopp. Hier ist der kleine Kreis, den er zwischen den Zähnen zeichnet, als Stift am unteren Rad gedeutet. Der Einschnitt im Ring ist als Mittel gedeutet, ihn auf seinem Bolzen festzuklemmen, sodass Reibung ihn zwischen den Stößen festhält. Der Schlüssel, der Bolzen, die Platte, die die Wellen hält, und die Größen sind erfunden. Die Klinke für die Sägezähne fehlt, wie in der Zeichnung. Die Feder fehlt ebenfalls, darum dreht sich das Modell einfach zurück, um das Entspannen zu zeigen.",
  values: { " turns": " Umdrehungen", "Stopped": "Gestoppt", "Winding": "Aufziehen", "Unwinding": "Entspannen" },
  text: "Eine andere Art von Stopp für denselben Zweck."
});
