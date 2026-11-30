M507.tr(1, {
  title: "Rollen und offener Riemen",
  lede: "Ein Riemen läuft um zwei Räder, die Riemenscheiben heißen. Wenn sich eine Scheibe dreht, nimmt der Riemen die andere mit. Beide drehen sich in dieselbe Richtung, und die Wellen können weit auseinander liegen.",
  alt: "Zwei Riemenscheiben mit Speichen, eine über der anderen, verbunden durch einen flachen Riemen, der auf beiden Seiten gerade nach oben läuft. Die untere Scheibe treibt an, die obere folgt.",
  parts: {
    drive: { name: "Antriebsscheibe", note: "Die untere Scheibe. Ein Motor dreht ihre Welle, und sie zieht den Riemen mit." },
    driven: { name: "Abtriebsscheibe", note: "Die obere Scheibe. Der Riemen dreht sie. Achte auf ihre dunkle Speiche, dann siehst du, wie schnell sie ist." },
    belt: { name: "Riemen", note: "Ein flacher Ring aus Leder. Er haftet auf den Scheiben und rutscht nicht. Achte auf die rote Markierung, wie sie herumläuft." },
    shaft: { name: "Wellen", note: "Jede Scheibe sitzt fest auf einer Welle. Die Wellen laufen in Lagern im Rahmen dahinter." }
  },
  controls: { size: { label: "Größe der oberen Scheibe", options: { "0.5": "Halb", "1": "Gleich", "2": "Doppelt" } } },
  readouts: { in: "Untere Scheibe", out: "Obere Scheibe" },
  how: [
    "Die untere Scheibe dreht sich und zieht den Riemen mit. Der Riemen läuft auf einer Seite nach oben und auf der anderen nach unten. Er nimmt die obere Scheibe in derselben Richtung mit.",
    "Der Riemen rutscht nicht, deshalb sind beide Ränder genau so schnell wie der Riemen. Eine Scheibe, die doppelt so breit ist, muss sich halb so schnell drehen, um mitzukommen.",
    "Probiere die obere Scheibe halb so groß aus, dann doppelt so groß. Vergleiche jedes Mal ihre Drehzahl mit der unteren."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Größen, der Abstand der Wellen und der Rahmen dahinter sind erfunden. Brown zeichnet beide Scheiben gleich groß; die anderen beiden Größen wurden hinzugefügt, um die Änderung der Drehzahl zu zeigen. Ein echter Riemen dehnt sich und rutscht ein wenig, deshalb würde die obere Scheibe ein paar Umdrehungen verlieren.",
  text: "Zeigt die Kraftübertragung durch einfache Riemenscheiben und einen offenen Riemen. In diesem Fall drehen sich beide Scheiben in derselben Richtung."
});
