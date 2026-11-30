M507.tr(2, {
  title: "Rollen und gekreuzter Riemen",
  lede: "Zwei Riemenscheiben sind durch einen Riemen verbunden, der sich zwischen ihnen kreuzt. Durch die Kreuzung dreht sich die obere Scheibe in die Gegenrichtung der unteren. So lässt sich einfach eine Welle rückwärts laufen lassen.",
  alt: "Zwei Riemenscheiben mit Speichen, eine über der anderen, verbunden durch einen flachen Riemen, der sich zwischen ihnen kreuzt. Die untere Scheibe treibt an, die obere dreht sich andersherum.",
  parts: {
    drive: { name: "Antriebsscheibe", note: "Die untere Scheibe. Ein Motor dreht ihre Welle, und sie zieht den Riemen mit." },
    driven: { name: "Abtriebsscheibe", note: "Die obere Scheibe. Der Riemen dreht sie in die Gegenrichtung. Achte auf ihre dunkle Speiche, dann siehst du, wie schnell sie ist." },
    belt: { name: "Riemen", note: "Ein flacher Ring aus Leder, zwischen den Scheiben gekreuzt. Jede Hälfte bekommt eine halbe Drehung, deshalb berührt immer dieselbe Seite die Scheiben. Achte auf die rote Markierung, wie sie herumläuft." },
    shaft: { name: "Wellen", note: "Jede Scheibe sitzt fest auf einer Welle. Die Wellen laufen in Lagern im Rahmen dahinter." }
  },
  controls: { size: { label: "Größe der oberen Scheibe", options: { "0.5": "Halb", "1": "Gleich", "2": "Doppelt" } } },
  readouts: { in: "Untere Scheibe", out: "Obere Scheibe" },
  how: [
    "Der Riemen verlässt die untere Scheibe auf einer Seite und erreicht die obere auf der anderen. Deshalb zieht er die obere Scheibe in die Gegenrichtung. Die beiden Hälften des Riemens reiben aneinander, wo sie sich kreuzen.",
    "Der Riemen rutscht nicht, deshalb sind beide Ränder genau so schnell wie der Riemen. Eine Scheibe, die doppelt so breit ist, dreht sich halb so schnell.",
    "Probiere die obere Scheibe halb so groß aus, dann doppelt so groß. Achte darauf, wo sich der Riemen kreuzt. Die Kreuzung wandert näher an die kleinere Scheibe."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Größen, der Abstand der Wellen und der Rahmen dahinter sind erfunden. Brown zeichnet beide Scheiben gleich groß; die anderen beiden Größen wurden hinzugefügt, um die Änderung der Drehzahl zu zeigen. Sein Text beschreibt auch drei Scheiben und zwei Riemen, mit denen eine Welle in beide Richtungen laufen kann; das ist hier nicht dargestellt.",
  text: "Unterscheidet sich von 1 dadurch, dass statt des offenen ein gekreuzter Riemen verwendet wird. In diesem Fall ist die Drehrichtung der Scheiben umgekehrt. Ordnet man auf der anzutreibenden Welle drei Scheiben nebeneinander an, die mittlere fest und die beiden anderen lose darauf, und verwendet man sowohl einen offenen als auch einen gekreuzten Riemen, so lässt sich die Drehrichtung dieser Welle umkehren, ohne den Antrieb anzuhalten oder umzukehren. Ein Riemen läuft immer auf der festen Scheibe und der andere auf einer der losen Scheiben. Die Welle wird in die eine oder die andere Richtung angetrieben, je nachdem, ob der offene oder der gekreuzte Riemen auf der festen Scheibe liegt."
});
