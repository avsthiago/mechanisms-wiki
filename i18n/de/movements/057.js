M507.tr(57, {
  title: "Riemen treiben zwei Zahnräder und ein wanderndes Ritzel an",
  lede: "Eine kleine Scheibe treibt zwei Riemen an. Sie drehen einen großen Ring und ein Zahnrad darin in entgegengesetzte Richtungen. Ein kleines Zahnrad dazwischen dreht sich und wandert auch um die Mitte, sodass eine drehende Scheibe drei verschiedene Bewegungen liefert.",
  alt: "Eine kleine Riemenscheibe oben. Ein Riemen läuft von ihr um die Außenseite eines großen Rings mit Zähnen an der Innenseite. Ein zweiter Riemen kreuzt sich und läuft hinunter zu einer Scheibe auf einem Zahnrad in der Mitte des Rings. Ein kleines rotes Zahnrad unten greift in beide und wird von einem Arm gehalten, der um die Mitte schwingt.",
  parts: {
    drive: { name: "Antriebsscheibe", note: "Die kleine Scheibe oben. Beide Riemen laufen auf ihr, deshalb treibt sie alles andere an." },
    ring: { name: "Ring", note: "Ein großer Ring mit Zähnen innen. Der offene Riemen läuft um seinen Außenrand, deshalb dreht er sich in dieselbe Richtung wie die Antriebsscheibe. Achte auf seinen dunklen Streifen." },
    pinion: { name: "Ritzel", note: "Ein kleines Zahnrad, Ritzel genannt, eingeklemmt zwischen dem Ring und dem inneren Zahnrad. Achte darauf, wie es sich auf seinem Stift dreht und zugleich um die Mitte wandert." },
    inner: { name: "Inneres Zahnrad", note: "Ein Zahnrad in der Mitte des Rings, mit einer Scheibe fest auf seiner Vorderseite. Der gekreuzte Riemen dreht es in die entgegengesetzte Richtung wie den Ring." },
    arm: { name: "Schwingarm", note: "Hält den Stift des Ritzels. Er schwingt frei um dieselbe Mitte wie der Ring, damit das Ritzel herumwandern kann." },
    belt: { name: "Riemen", note: "Zwei flache Lederriemen. Der um den Ring ist offen. Der zum inneren Zahnrad ist gekreuzt, deshalb dreht er seine Scheibe in die andere Richtung. Achte auf die roten Markierungen." }
  },
  controls: { sun: { label: "Scheibe am inneren Zahnrad", presets: { 40: "Klein", 91: "Arm steht still", 130: "Groß" } } },
  readouts: { ring: "Ring", sun: "Inneres Zahnrad", arm: "Ritzelarm" },
  how: [
    "Die obere Scheibe dreht sich, und beide Riemen bewegen sich. Der offene Riemen dreht den Ring in dieselbe Richtung wie die obere Scheibe. Der gekreuzte Riemen dreht das innere Zahnrad in die andere Richtung. Das rote Ritzel sitzt dazwischen, mit seinen Zähnen in beiden.",
    "Der Ring schiebt das Ritzel in die eine Richtung, und das innere Zahnrad schiebt es in die andere. Ist ein Schub stärker, wird der Arm des Ritzels mit herumgetragen. So dreht sich das Ritzel auf seinem Stift und wandert auch um die Mitte.",
    "Probiere die kleine Scheibe aus, dann Arm steht still, dann die große Scheibe. Eine größere Scheibe lässt das innere Zahnrad langsamer drehen. Achte darauf, wie der Arm stehen bleibt und dann in dieselbe Richtung wie der Ring herumkriecht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt nicht, wie die Teile gehalten werden. Die Platte, die Pfosten, die Speichen hinter dem Ring und der Arm, der das Ritzel trägt, sind erfunden, ebenso die Größen und die Zähnezahl. Die Wahl der Scheibengröße am inneren Zahnrad wurde hinzugefügt, um zu zeigen, wie sie den Arm lenkt.",
  values: {},
  text: "Die kleine Scheibe oben ist der Antrieb; das große innenverzahnte Zahnrad und das gleichachsige Zahnrad darin werden von den Riemen in entgegengesetzte Richtungen angetrieben und geben zugleich dem Zwischenritzel unten Bewegung, sowohl um seine eigene Mitte als auch um die gemeinsame Mitte der beiden gleichachsigen Zahnräder."
});
