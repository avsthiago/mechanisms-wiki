M507.tr(11, {
  title: "Riemen zu einer Welle im rechten Winkel, ohne Leitrollen",
  lede: "Ein Riemen überträgt die Drehung von einer waagerechten Welle auf eine andere, die sie im rechten Winkel kreuzt. Der Riemen verdreht sich auf jeder Seite einfach um eine Vierteldrehung, deshalb braucht man keine Leitrollen. Der Haken ist, dass es nur in eine Richtung funktioniert.",
  alt: "Eine breite Trommel auf einer waagerechten Welle oben und darunter rechts eine Riemenscheibe mit Speichen, deren Welle auf dich zeigt. Ein flacher Riemen läuft gerade zwischen ihnen und verdreht sich auf jeder Seite um eine Vierteldrehung.",
  parts: {
    drive: { name: "Obere Trommel", note: "Eine breite Trommel auf der oberen Welle, die von links nach rechts läuft. Sie dreht sich ständig und zieht den Riemen. Achte auf den dunklen Streifen an ihrem Ende." },
    driven: { name: "Untere Scheibe", note: "Eine Riemenscheibe mit Speichen auf einer Welle, die direkt auf dich zeigt. Sie sitzt rechts von der Trommel und davor. Achte auf ihre dunkle Speiche." },
    belt: { name: "Riemen", note: "Ein flacher Ring aus Leder. Jeder Strang macht zwischen den Scheiben eine Vierteldrehung. Achte auf die rote Markierung, wie sie herumläuft." }
  },
  controls: { dir: { label: "Trommel drehen", options: { "1": "Vorwärts", "-1": "Rückwärts" } } },
  readouts: { in: "Trommel", out: "Untere Scheibe", belt: "Riemen" },
  how: [
    "Die Trommel zieht den Riemen an ihrer Vorderseite nach unten. Der Riemen läuft zur rechten Seite der unteren Scheibe und unter ihr herum. Dann steigt er gerade nach oben und läuft zurück zur Rückseite der Trommel.",
    "Ein Riemen bleibt nur dann auf einer Scheibe, wenn er gerade aufläuft, in einer Linie mit der Mitte des Randes. Hier verlässt jeder Strang die eine Scheibe genau in einer Linie mit der Mitte der anderen. Darum sitzt die untere Scheibe seitlich und davor. Jeder Strang verdreht sich unterwegs um eine Vierteldrehung.",
    "Probiere vorwärts aus, dann rückwärts. Rückwärts läuft jeder Strang schräg auf, deshalb wandert der Riemen seitlich über die Ränder und fällt herunter. Schalte zurück, bevor er fällt, und sieh zu, wie er zur Mitte zurückwandert. Wähle vorwärts, um einen abgefallenen Riemen wieder aufzulegen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Größen, der Abstand der Wellen und der Rahmen sind erfunden. Brown sagt nicht, welche Scheibe antreibt; hier ist es die Trommel. Wie schnell der Riemen seitlich wandert, ist daraus berechnet, wo jeder Strang aufläuft, als würde der Riemen auf einem Rand nie seitlich rutschen. Ein echter Riemen rutscht ein wenig, deshalb kann er langsamer herunterwandern.",
  values: { "off": "ab", "sliding": "wandert", "on": "drauf" },
  text: "Eine andere Methode, dasselbe Ergebnis wie bei 3 zu erreichen, ohne Leitrollen."
});
