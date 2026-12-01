M507.tr(36, {
  title: "Mangelrad und Ritzel",
  lede: "Ein kleines Zahnrad dreht sich gleichmäßig in eine Richtung, doch das große Rad dreht sich erst in die eine Richtung und dann wieder zurück. Das kleine Rad läuft an beiden Seiten eines gebogenen Zahnstreifens entlang. Mangeln, Maschinen, die nasse Wäsche zwischen Walzen pressen, nutzten das, um den Stoff hin und her zu rollen.",
  alt: "Ein großes aufrechtes Rad mit einem Zahnstreifen in Form eines C, der auf seiner Fläche befestigt ist. Ein kleines Zahnrad unten greift in den Streifen. Seine Welle geht durch einen Schlitz in einer aufrechten Stange.",
  parts: {
    pinion: { name: "Ritzel", note: "Das kleine Zahnrad. Es dreht sich immer in dieselbe Richtung. Es läuft außen am Streifen entlang, um das Ende herum und innen wieder zurück." },
    wheel: { name: "Mangelrad", note: "Das große Rad. Es dreht sich in eine Richtung, hält an und dreht sich zurück. Die Nut in seiner Fläche hält das Ende der Ritzelwelle, damit die Zähne beisammen bleiben." },
    track: { name: "Zahnstreifen", note: "Am Rad befestigt, mit Zähnen an beiden Kanten und um beide Enden. Achte darauf, an welcher Kante das Ritzel ist, wenn das Rad die Richtung wechselt." },
    bar: { name: "Geschlitzte Stange", note: "Sie steht still. Die Welle des Ritzels gleitet in ihrem Schlitz auf und ab, damit das Ritzel von einer Kante des Streifens zur anderen wechseln kann." }
  },
  controls: { strip: { label: "Zahnstreifen", options: { long: "Lang", short: "Kurz" } } },
  readouts: { in: "Ritzel", out: "Rad" },
  how: [
    "Das kleine Zahnrad, Ritzel genannt, wird mit gleichmäßiger Geschwindigkeit gedreht. Es läuft außen am roten Zahnstreifen entlang und schiebt das Rad herum. Am Ende des Streifens rollt es um das Ende herum und kommt innen zurück.",
    "Innen schiebt dieselbe Drehung das Rad in die andere Richtung, also geht das Rad zurück. Ein Minuszeichen in der Anzeige bedeutet die andere Richtung. Die Innenkante ist ein kleinerer Kreis als die Außenkante, deshalb geht das Rad etwas schneller zurück. Die Welle des Ritzels gleitet im Schlitz der grünen Stange auf und ab, um die Seite zu wechseln. Eine Nut im Rad hält das Ende der Welle, damit sich die Zähne nicht lösen können.",
    "Probiere Lang aus, dann Kurz. Achte darauf, wie weit sich das Rad dreht, bevor es zurückgeht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Der Pfosten hinter dem Rad, der Sockel, die Größen und die Zähnezahl sind erfunden. Brown zeichnet die Nut in der Mitte des Rades weiter von den Zähnen entfernt. Hier hält sie rundherum denselben Abstand zu den Zähnen, damit das Ritzel im Eingriff bleibt. Der kurze Streifen wurde hinzugefügt, um zu zeigen, was die Länge ändert.",
  values: {},
  text: "Mangelrad und Ritzel, so genannt wegen ihrer Verwendung in Mangeln, wandeln die fortlaufende Drehbewegung des Ritzels in eine hin- und hergehende Drehbewegung des Rades um. Die Welle des Ritzels hat eine schwingende Bewegung und läuft in einem geraden Schlitz in der aufrechten, feststehenden Stange, damit das Ritzel steigen und fallen und innerhalb und außerhalb der Verzahnung des Rades arbeiten kann. Die Nut in der Fläche des Mangelrades, die seinem Umriss folgt, soll die Ritzelwelle aufnehmen und führen und das Ritzel im Eingriff halten."
});
