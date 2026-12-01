M507.tr(489, {
  title: "Schaufelrad mit senkrechten Schaufeln",
  lede: "Ein Schaufelrad, dessen Schaufeln immer senkrecht nach unten hängen. Sie gleiten mit der Kante voraus ins Wasser und genauso wieder heraus, ohne darauf zu klatschen.",
  alt: "Schaufelrad mit acht Armen. Jede Schaufel hängt senkrecht, gehalten von einer Kurbel, die durch eine Lasche mit einem Ring auf einem feststehenden Exzenter verbunden ist.",
  parts: {
    a: { name: "Schaufeln", note: "Die Paddel. Jede kann sich dort drehen, wo sie an den Armen sitzt. Eine ist rot markiert, damit du ihr folgen kannst." },
    b: { name: "Arme", note: "Fest auf der Welle. Sie tragen die Schaufeln im Kreis herum." },
    c: { name: "Kurbeln", note: "Ein kurzer Hebel an jeder Schaufel. Dreht sich die Kurbel, dreht sich die Schaufel mit." },
    d: { name: "Ring", note: "Ein loser Ring mit eigenen Armen. Jeder Arm hält das Ende einer Kurbel." },
    e: { name: "Exzenter", note: "Eine runde Scheibe, die sich nicht dreht. Sie sitzt etwas seitlich der Welle, und der Ring dreht sich um sie." }
  },
  controls: { buckets: { label: "Schaufelart", options: { upright: "Senkrechte Schaufeln", fixed: "Feste Schaufeln" } } },
  readouts: { ang: "Raddrehwinkel", tilt: "Neigung der markierten Schaufel", rpm: "Geschwindigkeit" },
  viewLabels: { side: "Von vorn" },
  how: [
    "Die Welle dreht die Arme, und die Arme tragen die Schaufeln in einem großen Kreis herum. Der Ring läuft mit derselben Geschwindigkeit um. Aber seine Mitte liegt nicht auf der Welle. Die feststehende Scheibe hält ihn ein Stück zur Seite.",
    "Jede Kurbel ist genau so lang wie dieser seitliche Abstand. Deshalb zeigt die Kurbel beim Umlaufen immer in dieselbe Richtung, wie ein Sitz an einem Riesenrad, der immer waagerecht hängt. Die Schaufel ist an ihrer Kurbel befestigt, also bleibt auch sie senkrecht.",
    "Schalte auf feste Schaufeln, um ein gewöhnliches Rad zu sehen. Seine Schaufeln klatschen beim Eintauchen aufs Wasser und heben beim Austauchen Wasser mit. Beides verschwendet Kraft."
  ],
  note: "Dieses Modell ist nach Browns Beschreibung nachgebaut. Die Zahl der Arme, die Größen und das graue Gestell, das die Scheibe hält, sind erfunden.",
  values: {}
});
