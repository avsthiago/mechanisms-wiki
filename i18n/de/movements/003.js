M507.tr(3, {
  title: "Riemen um die Ecke über Leitrollen",
  lede: "Ein Riemen überträgt die Drehung von einer Welle auf eine andere, die in eine andere Richtung zeigt, nämlich im rechten Winkel. Zwei kleine Leitrollen führen den Riemen um die Ecke. Jede trägt eine Hälfte des Riemens.",
  alt: "Eine große Riemenscheibe mit Speichen oben rechts, zwei kleine Leitrollen nebeneinander oben links und eine Scheibe unten, deren Welle von links nach rechts läuft. Ein flacher Riemen läuft von der großen Scheibe über die Leitrollen und nach unten zur unteren Scheibe.",
  parts: {
    drive: { name: "Antriebsscheibe", note: "Die große Scheibe oben rechts. Ihre Welle zeigt direkt auf dich. Sie zieht den Riemen mit." },
    driven: { name: "Abtriebsscheibe", note: "Die Scheibe unten. Ihre Welle läuft von links nach rechts, im rechten Winkel zur oberen Welle. Dreh das Modell, um ihre dunkle Speiche zu beobachten." },
    guide: { name: "Leitrollen", note: "Zwei kleine Rollen nebeneinander auf einem festen Stift. Jede führt eine Hälfte des Riemens um die Ecke. Sie drehen sich in entgegengesetzte Richtungen." },
    belt: { name: "Riemen", note: "Ein flacher Ring aus Leder. Auf dem Weg nach unten zur unteren Scheibe macht jede Hälfte eine Vierteldrehung. Achte auf die rote Markierung, wie sie herumläuft." }
  },
  controls: { dir: { label: "Obere Scheibe drehen", options: { "1": "Vorwärts", "-1": "Rückwärts" } } },
  readouts: { in: "Obere Scheibe", out: "Untere Scheibe", gd: "Leitrollen" },
  how: [
    "Die obere Scheibe zieht den Riemen. Eine Hälfte läuft nach links über die vordere Leitrolle und fällt gerade nach unten. Sie läuft unter der unteren Scheibe durch, steigt zur hinteren Leitrolle auf und läuft zurück zur oberen Scheibe.",
    "Auf dem Weg nach unten macht jede Hälfte des Riemens eine Vierteldrehung. So kann sie flach auf der unteren Scheibe liegen, deren Welle in eine andere Richtung zeigt. Die beiden Hälften bewegen sich in entgegengesetzte Richtungen, deshalb drehen sich die Leitrollen gegenläufig. Darum sind es zwei.",
    "Probiere vorwärts aus, dann rückwärts. Der Riemen läuft in beide Richtungen gleich gut. Ein Riemen, der ohne Leitrollen direkt von einer Welle zur anderen verdreht ist, springt bei Rückwärtslauf von den Scheiben ab."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung und Beschreibung nachgebaut. Die Größen, der Abstand der Wellen und der Rahmen sind erfunden. Brown sagt nicht, welche Scheibe antreibt; hier ist es die große. Die beiden Leitrollen teilen sich einen Stift, deshalb läuft der Riemen leicht schräg zur oberen Scheibe. Bei einem echten Antrieb würde man sie ein wenig neigen, damit der Riemen gerade aufläuft.",
  text: "Eine Methode, Bewegung mithilfe von Leitrollen von einer Welle auf eine andere im rechten Winkel zu übertragen. Es gibt zwei dieser Rollen, nebeneinander, eine für jede Hälfte des Riemens."
});
