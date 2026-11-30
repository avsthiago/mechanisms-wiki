M507.tr(4, {
  title: "Gekreuzter Riemen zu einer senkrechten Welle",
  lede: "Ein Riemen überträgt die Drehung von einer waagerechten Welle auf eine senkrechte darunter. Zwei Leitrollen führen den Riemen nach unten und um die Ecke zu einer Trommel auf der senkrechten Welle. Der gekreuzte Riemen haftet besser auf den Scheiben.",
  alt: "Eine große Riemenscheibe mit Speichen oben, zwei kleine Leitrollen unten links und rechts und eine Trommel auf einer senkrechten Welle dazwischen. Ein flacher Riemen kreuzt sich unter der oberen Scheibe, läuft nach unten zu den Leitrollen und umschlingt die Trommel einmal.",
  parts: {
    drive: { name: "Antriebsscheibe", note: "Die große Scheibe oben. Ihre Welle zeigt direkt auf dich. Sie dreht sich immer in dieselbe Richtung und zieht den Riemen mit." },
    driven: { name: "Trommel", note: "Eine Trommel auf einer senkrechten Welle, zwischen den Leitrollen. Der Riemen läuft einmal um sie herum. Achte auf den dunklen Streifen oben." },
    guide: { name: "Leitrollen", note: "Zwei kleine Rollen auf festen Stiften. Sie lenken den Riemen aus seiner Schräge in einen waagerechten Lauf zur Trommel." },
    belt: { name: "Riemen", note: "Ein flacher Ring aus Leder. Zwischen den Leitrollen und der Trommel macht jede Hälfte eine Vierteldrehung. Achte auf die rote Markierung, wie sie herumläuft." }
  },
  controls: { belt: { label: "Riemen", options: { cross: "Gekreuzt", open: "Offen" } } },
  readouts: { in: "Obere Scheibe", out: "Trommel" },
  how: [
    "Die obere Scheibe zieht den Riemen nach unten zu den Leitrollen. Von jeder läuft der Riemen waagerecht zur Trommel. Er läuft einmal um die Trommel und verlässt sie auf der anderen Seite, etwas weiter oben.",
    "Auf den waagerechten Strecken macht der Riemen eine Vierteldrehung. So kann er flach auf der Trommel liegen, deren Welle senkrecht steht. Die obere Welle und die Trommelwelle liegen beide in einer ebenen Fläche, im rechten Winkel zueinander.",
    "Probiere gekreuzt aus, dann offen. Der offene Riemen berührt weniger als die Hälfte der oberen Scheibe. Gekreuzt umschlingt er sie fast ganz und haftet deshalb viel besser. Achte auch darauf, dass sich die Trommel in die andere Richtung dreht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung und Beschreibung nachgebaut. Die Größen, der Abstand der Wellen und der Rahmen sind erfunden. Brown sagt nicht, welche Scheibe antreibt; hier ist es die obere. In seiner Zeichnung scheint sich der Riemen um die Trommel zu winden; hier macht er genau eine Umdrehung. Deshalb sitzt die rechte Leitrolle etwas höher als die linke.",
  text: "Eine Methode, Bewegung von einer Welle auf eine andere im rechten Winkel zu übertragen, deren Achse in derselben Ebene liegt. Hier ist ein gekreuzter Riemen dargestellt. Ein offener Riemen kann verwendet werden, aber der gekreuzte ist vorzuziehen, da er mehr Berührungsfläche bietet."
});
