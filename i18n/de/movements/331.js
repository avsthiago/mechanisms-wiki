M507.tr(331, {
  title: "Maschine mit Kulissenkreuzkopf",
  lede: "Ein Kurbelzapfen arbeitet in einem Schlitz, der quer durch den Kreuzkopf geschnitten ist. Der Zapfen gleitet im Schlitz hin und her und schiebt dabei den Kreuzkopf auf und ab. Der Kreuzkopf läuft zwischen zwei Pfosten, deshalb kann er sich nur geradeaus bewegen.",
  alt: "Ein Maschinengestell mit zwei Pfosten und einem Querbalken oben. Ein breiter Block mit einem langen Schlitz gleitet zwischen den Pfosten auf und ab. Ein Kurbelzapfen sitzt im Schlitz, und dahinter steht ein großes Schwungrad.",
  parts: {
    crank: { name: "Schwungrad und Kurbel", note: "Ein schweres Rad auf einer Welle, mit einem kurzen Arm. Das Gewicht des Rades hält die Kurbel gleichmäßig in Bewegung." },
    wrist: { name: "Kurbelzapfen", note: "Der Zapfen am Ende des Arms. Achte darauf, wie er kreist und im Schlitz hin und her gleitet." },
    yoke: { name: "Kulissenkreuzkopf", note: "Ein breiter Block mit einem langen Schlitz. Die Pfosten auf beiden Seiten halten ihn, deshalb geht er nur auf und ab." },
    piston: { name: "Kolbenstange und Kolben", note: "Gehen vom Kreuzkopf nach unten durch den Sockel in den Zylinder." }
  },
  controls: { r: { label: "Kurbelradius", presets: { 14: "Kurz", 24: "Mittel", 34: "Lang" } } },
  readouts: { y: "Kreuzkopf", x: "Zapfen im Schlitz", s: "Hub" },
  closed: "Zylinder",
  how: [
    "Der Kurbelzapfen läuft auf einem Kreis. Der Schlitz ist genau so breit wie der Zapfen. Der Zapfen kann im Schlitz hin und her gleiten, aber er schiebt den Kreuzkopf auf und ab.",
    "Es gibt keinen Pleuel, also lehnt sich nichts, und nichts drückt den Kreuzkopf zur Seite. Der Kreuzkopf ist am schnellsten, wenn der Zapfen auf Höhe der Welle ist. Er bleibt kurz stehen, wenn der Zapfen am höchsten und am tiefsten Punkt ist.",
    "Probiere einen kurzen Radius aus, dann einen langen. Schau, wie weit der Kreuzkopf geht und wie weit der Zapfen im Schlitz gleitet. Wähle Geschlossen, um den Zylinder so zu sehen, wie er von außen aussieht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Der Zylinder, sein Deckel, der Sockel, der Balken, der die Welle trägt, der Kurbelarm und alle Maße sind erfunden. Die gekreuzten Streben zwischen den Pfosten sind weggelassen, damit man die Kurbel sieht. Der Zylinder ist durchsichtig, damit man den Kolben sieht.",
  text: "Eine Maschine mit Kurbelbewegung wie in 93 und 279 dieser Tabelle dargestellt, wobei der Kurbelzapfen in einem Kulissenkreuzkopf A arbeitet. Dieser Kreuzkopf läuft zwischen den Säulenführungen D, D des Maschinengestells."
});
