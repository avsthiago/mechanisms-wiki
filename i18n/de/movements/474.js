M507.tr(474, {
  title: "Herons Äolipile",
  lede: "Eine hohle Kugel dreht sich auf zwei Rohren über einem Topf mit kochendem Wasser. Dampf füllt die Kugel und schießt aus gebogenen Armen heraus, und die Kugel dreht sich in die Gegenrichtung. Sie wurde vor mehr als 2000 Jahren im alten Ägypten gebaut und wird oft die erste Dampfmaschine genannt.",
  alt: "Ein runder Topf mit Deckel steht auf vier gebogenen Beinen über einem kleinen Feuer. Zwei stehende Rohre steigen aus dem Deckel auf und halten eine Kugel zwischen sich. Vier gebogene Arme ragen rund um die Kugel heraus, und Dampf strömt aus ihren Enden.",
  parts: {
    pot: { name: "Kessel", note: "Ein geschlossener Topf mit Wasser über dem Feuer. Der Dampf kann nirgends hin als durch die beiden Rohre nach oben." },
    ball: { name: "Kugel", note: "Hohl und frei drehbar auf den Enden der beiden Rohre. Dampf füllt sie von beiden Seiten." },
    arms: { name: "Gebogene Arme", note: "Kurze Rohre mit einem rechtwinkligen Knick am Ende. Jedes spritzt Dampf seitwärts, entlang des Kreises. Achte auf den roten Ring an einem von ihnen, um die Umdrehungen zu zählen." },
    fire: { name: "Feuer", note: "Es erhitzt das Wasser. Ein größeres Feuer macht schneller Dampf, so drückt der Dampf innen stärker." }
  },
  controls: { fire: { label: "Feuer", options: { low: "Klein", high: "Groß" } } },
  readouts: { w: "Kugel", p: "Dampf" },
  how: [
    "Das Feuer bringt das Wasser im geschlossenen Topf zum Kochen. Der Dampf steigt durch die beiden Rohre in die Kugel. Sein einziger Ausweg führt durch die gebogenen Arme, er schießt also aus ihren Enden in vier Strahlen.",
    "Wird ein Dampfstrahl aus einem Arm gedrückt, wird der Arm in die andere Richtung zurückgedrückt. Dieser Druck heißt Rückstoß. Alle vier Strahlen zeigen im Kreis in dieselbe Richtung, so drehen alle vier Stöße die Kugel in die Gegenrichtung. Die Kugel wird schneller, bis Luft und Reibung an den Rohren sie ebenso stark bremsen, wie die Strahlen sie drücken.",
    "Sieh zu, wie sie aus dem Stillstand anläuft, während sich der Dampf aufbaut. Probiere dann ein kleines Feuer und ein großes und vergleiche, wie schnell der rote Ring herumgeht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Das Feuer unter dem Topf, die Zahl der Arme und alle Größen sind erfunden. Die Dampfzahlen sind nur ein Anhaltspunkt. Wie die Kugel schneller wird, ist vereinfacht: ein gleichmäßiger Stoß der Strahlen gegen einen Widerstand, der mit der Geschwindigkeit wächst.",
  values: { " rpm": " U/min", " kPa": " kPa" },
  keep: ["kPa"],
  text: "Äolipile oder Herons Dampfspielzeug, von Heron von Alexandria 130 Jahre v. Chr. beschrieben und heute als die erste Dampfmaschine angesehen, deren Drehform sie darstellen mag. Vom unteren Gefäß, dem Kessel, steigen zwei Rohre auf, die Dampf zum kugelförmigen Gefäß oben leiten und die Zapfen bilden, auf denen sich das Gefäß durch das Ausströmen des Dampfes aus mehreren gebogenen Armen in Pfeilrichtung dreht. Sie arbeitet nach demselben Grundsatz wie Barkers Mühle, 438 in dieser Tafel."
});
