M507.tr(324, {
  title: "Parallellineal mit gekreuzten Armen",
  lede: "Zwei Lineale sind durch zwei Arme verbunden, die sich wie eine Schere kreuzen. Wenn sich die Lineale öffnen oder schließen, bleiben ihre Kanten parallel und ihre Enden in einer Linie. Ein Bleistift an der Kante zieht Linien, die sich nie treffen.",
  alt: "Zwei lange, flache Lineale übereinander auf einem Blatt Papier, durch zwei gekreuzte Arme mit einem Stift an der Kreuzung verbunden. Die Arme enden in Stiften, die in einem Schlitz links an jedem Lineal gleiten. Ein Bleistift zieht Linien an der Oberkante des oberen Lineals entlang.",
  parts: {
    held: { name: "Unteres Lineal", note: "Es wird aufs Papier gedrückt und bleibt still. Nahe seinem linken Ende hat es einen Schlitz." },
    moving: { name: "Oberes Lineal", note: "Es bewegt sich geradlinig das Blatt hinauf und hinunter. Seine Enden bleiben in einer Linie mit dem unteren Lineal." },
    arms: { name: "Gekreuzte Arme", note: "Zwei gleiche Arme mit einem Stift an der Kreuzung. Ein Ende jedes Arms ist an einem Lineal festgestiftet. Das andere Ende hat einen Stift, der in einem Schlitz gleitet." },
    pencil: { name: "Bleistift", note: "Er zeichnet an der Oberkante des oberen Lineals entlang. Achte darauf, wie sich die Linien häufen." }
  },
  controls: { step: { label: "Abstand zwischen den Linien", presets: { "6": "Eng", "12": "Mittel", "16": "Weit" } } },
  speed: { label: "Tempo", unit: " Zyklen/min" },
  readouts: { g: "Abstand", n: "Linien" },
  how: [
    "Die beiden Arme sind gleich lang und kreuzen sich in ihrer Mitte. Wenn sich die Lineale voneinander entfernen, öffnen sich die Arme gleichmäßig auf beiden Seiten der Kreuzung. Darum geht das obere Lineal geradlinig nach oben und kippt nie.",
    "Das Ende jedes Arms, das nicht festgestiftet ist, gleitet in einem Schlitz. Wenn sich die Arme öffnen, stehen sie aufrechter und reichen seitlich weniger weit. Die Stifte gleiten dazu in den Schlitzen entlang.",
    "Probiere Eng aus, dann Weit. Achte darauf, wie die Stifte in den Schlitzen gleiten, während die Bleistiftlinien parallel bleiben."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Das Blatt Papier und der Bleistift wurden hinzugefügt, damit man die Linien sieht. Die Schlitzlängen, die Armlängen und die Dicken sind erfunden. Beim wirklichen Gebrauch hältst du ein Lineal fest und schiebst das andere; hier bleibt das untere still.",
  values: { "of": "von" },
  text: "Zusammengesetztes Parallellineal, bestehend aus zwei einfachen Linealen, A, A, die durch zwei gekreuzte Arme verbunden sind, die in der Mitte ihrer Länge zusammengestiftet und jeweils an einem Ende an einem der Lineale festgestiftet sind und mit dem anderen durch einen Schlitz und einen Gleitstift verbunden sind, wie bei B gezeigt. Hier werden außer den Kanten auch die Enden parallel gehalten. Das Bauprinzip der verschiedenen dargestellten Lineale wird bei der Gestaltung einiger Maschinenteile ausgenutzt."
});
