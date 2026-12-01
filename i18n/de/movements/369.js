M507.tr(369, {
  title: "Zykloidenpendel",
  lede: "Ein Pendel, dessen Schnur sich beim Schwingen an zwei gebogene Backen legt. Die Backen biegen die Bahn des Pendelgewichts zu einer Kurve, die Zykloide heißt. Dann dauert jeder Schwung genau gleich lang, ob groß oder klein, und das braucht eine Uhr.",
  alt: "Ein Balken, unter dem zwei gebogene Backen hängen, auf jeder Seite einer Schnur eine. Ein violettes Gewicht an der Schnur schwingt entlang einer gepunkteten Kurve, und die Schnur liegt an jedem Ende des Schwungs an einer Backe. Vorn schwingt zum Vergleich ein helles Pendel an einer geraden Schnur.",
  parts: {
    cheeks: { name: "Backen", note: "Zwei gebogene Platten unter dem Balken befestigt. Ihre Kanten sind zu einer Zykloide geschnitten, der Kurve, die ein Punkt am Rand eines rollenden Rades zeichnet." },
    cord: { name: "Schnur", note: "Hängt zwischen den Backen vom Balken. Schwingt das Gewicht hinaus, legt sich die Schnur an eine Backe, sodass der schwingende Teil kürzer wird." },
    bob: { name: "Pendelgewicht", note: "Das Gewicht. Es läuft entlang der gepunkteten Kurve, die ebenfalls eine Zykloide ist. Schau, wie es für jeden Schwung gleich lang braucht." },
    ghost: { name: "Einfaches Pendel", note: "Ein gewöhnliches Pendel gleicher Länge an einer geraden Schnur, das vorn an einem Stift hängt. Es dient zum Vergleichen." }
  },
  controls: { amp: { label: "Größe des Schwungs", options: { small: "Klein", mid: "Mittel", large: "Groß" } } },
  readouts: { cyc: "Zykloidenschwung", circ: "Einfacher Schwung" },
  how: [
    "Das Pendelgewicht schwingt von einer Seite zur anderen. Nahe den Enden des Schwungs liegt die Schnur an einer der gebogenen Backen. Nur der Teil unterhalb der Backe kann schwingen, also steigt das Gewicht steiler als an einer einfachen Schnur.",
    "Bei einem einfachen Pendel dauert ein großer Schwung etwas länger als ein kleiner. Die Backen beheben das. Sie lassen das Gewicht auf einer Zykloide laufen, und auf dieser Kurve zieht das Gefälle immer im gleichen Verhältnis zum Abstand von der Mitte zurück. So geht ein weiter Schwung genau richtig schneller, und jeder Schwung dauert gleich lang.",
    "Die beiden Anzeigen messen einen vollen Schwung, hin und zurück. Probiere Klein aus, dann Groß. Die Zeit der Zykloide bleibt gleich. Das einfache Pendel wird langsamer und fällt hinter das Pendelgewicht zurück."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Der Stift und das helle einfache Pendel vorn wurden zum Vergleichen hinzugefügt. Der Balken ist allein gezeigt, ohne die Wand oder das Uhrgehäuse, an dem er befestigt wäre. Die Zeit für einen Schwung ist erfunden. Luft und Reibung sind weggelassen, daher sterben die Schwünge nie ab.",
  values: { "timing": "misst" },
  text: "Zykloidenflächen, die das Pendel zwingen, sich auf einer Zykloidenkurve zu bewegen, sodass die Schwingungen isochron oder gleich lang dauern."
});
