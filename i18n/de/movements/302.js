M507.tr(302, {
  title: "Unruhhemmung",
  lede: "Ein Rad mit Sägezähnen am Rand wird von einem Gewicht herumgezogen. Zwei kleine Platten an einer schaukelnden Stange fangen seine Zähne nacheinander auf, sodass es sich Schritt für Schritt weiterdreht. Ein Balken mit einer schweren Kugel an jedem Ende sitzt fest an der Stange und bremst das Schaukeln.",
  alt: "Ein breites Band von der Seite, mit einer Reihe Sägezähne an der Oberkante, auf einer senkrechten Welle stehend. Knapp über den Zähnen zeigt eine Stange genau auf dich, als kleiner Kreis zu sehen. Zwei kurze, flache Platten spreizen sich von der Stange nach unten wie ein umgedrehtes V, eine reicht zu den Zähnen auf der nahen Seite und eine zu den Zähnen auf der fernen Seite. Hinter dem Band sitzt ein langer Balken quer an der Stange, mit einer großen Kugel an jedem Ende.",
  parts: {
    wheel: { name: "Kronenrad", note: "Seine Zähne stehen rund um den Rand wie die Spitzen einer Krone. Ein Gewicht, das nicht gezeigt wird, will es immer drehen. Die Zähne, die dir am nächsten sind, wandern nach rechts. Achte darauf, wie der rote Zahn Schritt für Schritt herumgeht." },
    verge: { name: "Stange und Paletten", note: "Die Stange liegt oben quer über dem Rad und schaukelt hin und her. Eine flache Platte hängt in die Zähne auf der nahen Seite, die andere in die Zähne auf der fernen Seite. Die Platten heißen Paletten." },
    balance: { name: "Unruh", note: "Ein Balken mit einer Kugel an jedem Ende, fest an der Stange. Er ist schwer und lässt sich nur langsam in Gang setzen und anhalten. Deshalb dauert jeder Schlag seine Zeit." }
  },
  controls: { rb: { label: "Kugeln am Balken", presets: { "60": "Nah an der Stange", "80": "Auf halbem Weg", "100": "An den Enden" } } },
  readouts: { beat: "Schläge", swing: "Ausschlag" },
  how: [
    "Du schaust entlang der schaukelnden Stange. Das Gewicht zieht das Kronenrad herum, sodass die Zähne, die dir am nächsten sind, nach rechts wandern und die Zähne auf der fernen Seite nach links. Ein naher Zahn drückt auf die nahe Palette und schiebt sie zur Seite. Dadurch dreht sich die Stange und schwingt die ferne Palette nach unten in die Zähne auf der fernen Seite.",
    "Die nahe Palette schwingt hoch, bis ihr Zahn unter dem Ende durchrutscht. Das Rad springt weiter, aber sofort landet ein ferner Zahn auf der fernen Palette. Dieser Zahn stößt die Stange wieder zurück. Die schwere Unruh hält nicht sofort an, deshalb schiebt die Palette das Rad für einen Moment sogar rückwärts. Jeder Stoß und jedes Durchrutschen ist ein Schlag, und das Rad rückt bei zwei Schlägen um einen Zahn weiter.",
    "Nichts zieht die Unruh zur Mitte zurück. Nur ihr Gewicht bestimmt das Tempo. Sitzen die Kugeln weit außen, lässt sich die Unruh schwerer drehen, und die Schläge liegen weiter auseinander. Probiere Nah an der Stange aus, dann An den Enden, und zähle die Schläge."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung und Beschreibung nachgebaut. Brown zeigt das Band mit den Zähnen von der Seite, die beiden Paletten und die Unruh. Die Pfosten, der Sockel und die Maße sind erfunden, und das Gewicht, das das Rad dreht, fehlt. Die Paletten stehen weiter auseinander als bei Brown, und die Zähne sind größer und haben kleine flache Spitzen, damit jeder Zahn rechtzeitig gefangen wird. Dass man die Kugeln am Balken verschieben kann, ist erfunden, auch wenn alte Uhren dieser Art ähnlich eingestellt wurden. Wie sich Zähne und Paletten berühren, wird in der flachen Vorderansicht berechnet. Die Teile gleiten ohne Reibung aufeinander, und die Reibung, die den Ausschlag gleichmäßig hält, ist nur grob geschätzt.",
  values: { " a min": " pro Minute" },
  text: "Unruhhemmung. C ist die Unruh; A und B sind die Paletten; und D ist das Hemmungsrad."
});
