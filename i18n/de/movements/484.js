M507.tr(484, {
  title: "Spirale auf einem Zylinder",
  lede: "Ein breites Blatt ist wie das Gewinde einer Schraube um eine Trommel gewunden. Strömt Wind oder Wasser an der Trommel entlang, drückt er gegen das schräge Blatt, und die Trommel dreht sich. Die Welle kann dann eine Maschine antreiben.",
  alt: "Eine Trommel auf einer Welle zwischen zwei Ständern, mit einem breiten, spiralförmigen Blatt darum gewunden. Blaue Punkte strömen von links nach rechts an der Trommel entlang.",
  parts: {
    blade: { name: "Spiralblatt", note: "Ein dünnes Blatt, wie ein Schraubengewinde um die Trommel gewunden. Die Strömung drückt gegen seine schräge Fläche." },
    drum: { name: "Trommel", note: "Trägt das Blatt und dreht sich mit ihm. Achte auf den roten Streifen, um zu sehen, wie sie sich dreht." },
    shaft: { name: "Welle", note: "Läuft durch die Trommel und dreht sich in den beiden Ständern. Sie führt die Drehung zu einer Maschine hinaus." }
  },
  controls: { turns: { label: "Blatt", options: { "0.5": "Halbe Windung", "1": "Eine Windung", "2": "Zwei Windungen" } } },
  readouts: { v: "Strömung", r: "Trommel" },
  speed: { label: "Strömung", unit: " von 30" },
  how: [
    "Das Wasser läuft an der Trommel entlang, von einem Ende zum anderen. Jedes Stück Wasser trifft auf das schräge Blatt und drückt dagegen. Ein Druck auf eine schräge Fläche ist zum Teil ein Druck zur Seite, also schwenkt das Blatt herum, und die Trommel dreht sich mit.",
    "Achte auf die Punkte. Sie bewegen sich in geraden Linien und schneiden nie durch das Blatt. Während sich die Trommel dreht, scheint das Blatt mit dem Wasser mitzugleiten, wie eine Schraube, die sich in einer Mutter dreht. Bei einer Umdrehung der Trommel rückt das Wasser um eine Windung des Blatts weiter.",
    "Probiere die Blatteinstellung aus. Bei einer halben Windung dreht sich die Trommel langsam. Bei zwei Windungen liegen die Windungen dichter beieinander, also muss sich die Trommel schneller drehen, um bei gleicher Strömung mitzukommen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Der Sockel, die Strömung und ihre Geschwindigkeit sind erfunden. Hier dreht sich die Trommel genau im Takt der Strömung. Eine echte rutscht ein wenig und dreht sich etwas langsamer, und sie braucht eine stärkere Strömung, um eine Last anzutreiben.",
  values: {},
  text: "Eine um einen Zylinder gewundene Spirale, um die Bewegung des Windes oder eines Wasserstroms in eine Drehbewegung umzuwandeln."
});
