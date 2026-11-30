M507.tr(88, {
  title: "Kurvenscheibe und Anschläge",
  lede: "Eine Kurvenscheibe dreht sich ständig, aber die Scheibe dahinter bewegt sich ruckweise. Jede Umdrehung der Kurvenscheibe schiebt die Scheibe eine halbe Umdrehung weit und lässt sie dann ruhen. So wird eine gleichmäßige Drehung zu einer Drehung mit Pausen.",
  alt: "Eine große flache Scheibe mit zwei viereckigen Zapfen nahe ihrem Rand, einer auf jeder Seite. Davor dreht sich eine kleinere flache Kurvenscheibe in der Form eines Schneckenhauses auf einer Welle, die ein Stück neben der Mitte der Scheibe liegt. Eine Stufe am Rand der Kurvenscheibe liegt knapp unter dem linken Zapfen.",
  parts: {
    cam: { name: "Kurvenscheibe", note: "Eine flache Platte in der Form eines Schneckenhauses, auf der sich drehenden Welle befestigt. Die Stufe an ihrem Rand fasst die Anschläge und schiebt sie." },
    disc: { name: "Scheibe", note: "Dreht sich um ihre eigene Mitte, ein Stück neben der Welle der Kurvenscheibe. Sie bewegt sich nur, solange die Kurvenscheibe einen ihrer Anschläge schiebt." },
    stops: { name: "Anschläge", note: "Zwei viereckige Zapfen auf der Scheibe, einander gegenüber. Achte auf sie: Die Stufe schiebt einen und lässt ihn dann los." },
    brake: { name: "Bremse", note: "Ein Klotz, von einer Feder an den Rand der Scheibe gedrückt. Er reibt gerade genug, um die Scheibe festzuhalten, solange sie ruht." }
  },
  controls: { centre: { label: "Mitte der Scheibe", options: { off: "Neben der Welle der Kurvenscheibe", on: "Auf der Welle der Kurvenscheibe" } } },
  readouts: { cam: "Kurvenscheibe", disc: "Scheibe" },
  how: [
    "Die Kurvenscheibe dreht sich gleichmäßig. Ihr Rand hat eine Stufe. Wenn die Stufe herumkommt, fasst sie einen Anschlag an der Scheibe und schiebt ihn. Solange sie schiebt, dreht sich die Scheibe mit der Kurvenscheibe.",
    "Die Scheibe dreht sich um eine Mitte, die ein Stück neben der Welle der Kurvenscheibe liegt. Der Anschlag, der geschoben wird, entfernt sich also langsam von der Welle der Kurvenscheibe. Nach einer halben Umdrehung ist er über der Oberkante der Stufe und rutscht ab. Die Scheibe ruht, während die Kurvenscheibe ihre Umdrehung beendet. Der übrige Rand der Kurvenscheibe fällt nach innen ab, er gleitet also an den wartenden Anschlägen vorbei. Dann erreicht die Stufe den anderen Anschlag, der nun dort wartet, wo der erste begann.",
    "Probiere Auf der Welle der Kurvenscheibe aus. Jetzt bleibt der Anschlag immer im gleichen Abstand von der Welle der Kurvenscheibe. Er rutscht nie von der Stufe ab, die Scheibe dreht sich also einfach mit der Kurvenscheibe. Vergleiche in beiden Fällen die zwei Anzeigen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Form des Randes der Kurvenscheibe ist so berechnet, dass die Stufe jeden Anschlag fasst und ihn nach einer halben Umdrehung loslässt. Die Platte dahinter, der feste runde Zapfen, auf dem sich die Scheibe dreht, und alle Größen sind erfunden. Brown sagt nicht, was die Scheibe festhält, solange sie ruht, deshalb wurde ein Bremsklotz mit Feder hinzugefügt. Die Wahl der Scheibenmitte wurde hinzugefügt, um zu zeigen, warum die beiden Mitten auseinanderliegen müssen.",
  values: { " turns": " Umdrehungen" },
  text: "Stetige Drehbewegung wird in aussetzende Drehbewegung umgewandelt. Das Scheibenrad B, das die Anschläge C, D trägt, dreht sich um einen Mittelpunkt, der zur Kurvenscheibe A exzentrisch liegt. Wird der Kurvenscheibe A eine stetige Drehbewegung erteilt, so wird dem Rad B eine aussetzende Drehbewegung mitgeteilt. Die Anschläge befreien sich bei jeder halben Umdrehung von dem Versatz der Kurvenscheibe, wobei das Rad B in Ruhe bleibt, bis die Kurvenscheibe ihre Umdrehung vollendet hat, worauf sich dieselbe Bewegung wiederholt."
});
