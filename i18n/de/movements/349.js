M507.tr(349, {
  title: "Parallellineal mit Gelenkarmen",
  lede: "Zwei Lineale sind durch Gelenkarme verbunden, die in der Mitte knicken, und ein Stab läuft dazwischen. Wenn sich die Lineale öffnen oder schließen, bleiben ihre Kanten und ihre Enden alle parallel. Ein Bleistift an der Kante zieht Linien, die sich nie treffen.",
  alt: "Zwei lange, flache Lineale übereinander auf einem Blatt Papier, mit einem spitzen Stab dazwischen. Zwei Paar Gelenkarme, jedes wie ein liegendes V geknickt, verbinden die Lineale mit dem Stab. Ein Bleistift zieht Linien an der oberen Kante des oberen Lineals.",
  parts: {
    held: { name: "Unteres Lineal", note: "Auf das Papier gedrückt und festgehalten." },
    moving: { name: "Oberes Lineal", note: "Bewegt sich gerade auf und ab über die Seite. Seine Enden bleiben in einer Linie mit dem unteren Lineal." },
    bar: { name: "Mittelstab", note: "Läuft zwischen den Linealen. Die Gelenke der Arme sind an ihm angelenkt, sodass er die Arme gleichmäßig knicken lässt." },
    arms: { name: "Gelenkarme", note: "Jedes Paar hat zwei gleiche Arme, die am mittleren Gelenk zusammengesteckt sind. Ein Ende ist an jedem Lineal angelenkt." },
    pencil: { name: "Bleistift", note: "Zeichnet an der oberen Kante des oberen Lineals entlang. Achte darauf, wie sich die Linien häufen." }
  },
  controls: { step: { label: "Abstand zwischen den Linien", presets: { 4: "Eng", 8: "Mittel", 12: "Weit" } } },
  readouts: { g: "Spalt", n: "Linien" },
  speed: { label: "Tempo", unit: " Zyklen/min" },
  how: [
    "Jedes Armpaar ist an beiden Linealen und am Mittelstab angelenkt. Die beiden Arme sind gleich lang, deshalb sitzt der Stab immer genau in der Mitte zwischen den Linealen. Die Lineale können sich nicht verdrehen, weil beide Armpaare gleich stark knicken.",
    "Wenn sich die Lineale schließen, knicken die Arme stärker, und der Stab gleitet seitwärts. Wenn sie sich öffnen, strecken sich die Arme, und der Stab gleitet zurück. Die Lineale selbst bewegen sich nur auf und ab, deshalb ist jede Bleistiftlinie parallel zur vorigen.",
    "Probiere den engen Abstand aus, dann den weiten. Achte darauf, wie der Stab seitwärts gleitet, während die Lineale in einer Linie bleiben."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Das Blatt Papier und der Bleistift wurden hinzugefügt, um die Linien zu zeigen. Die Längen, Dicken und Stiftpositionen sind erfunden. Im echten Gebrauch hältst du ein Lineal fest und schiebst das andere; hier bleibt das untere stehen.",
  values: { " of ": " von " },
  text: "Eine weitere Form des Parallellineals. Die Arme sind in der Mitte gelenkig und mit einem Zwischenstab verbunden, wodurch die Enden des Lineals ebenso wie die Seiten parallel gehalten werden."
});
