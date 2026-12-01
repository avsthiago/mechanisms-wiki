M507.tr(158, {
  title: "Tretschemel und Scheibe",
  lede: "Ein Fußbrett, der Tretschemel, wird nach unten gedrückt und wieder losgelassen. Eine Stange verbindet ihn mit einem Stift auf einer schweren Scheibe, und der Stift zieht die Scheibe immer weiter herum. So kann ein Fuß, der sich nur auf und ab bewegt, ein Rad am Laufen halten, wie bei einer alten Nähmaschine oder einer Töpferscheibe.",
  alt: "Eine große runde Scheibe auf einer Welle, gehalten von einem Pfosten dahinter. Ein Stift nahe dem Rand der Scheibe trägt eine dünne Stange, die schräg nach unten zu einem langen Brett läuft. Das Brett ist rechts an einem Block angelenkt, und sein freies Ende ragt nach links heraus.",
  parts: {
    treadle: { name: "Tretschemel", note: "Ein langes Brett, das am rechten Ende angelenkt ist. Der Fuß drückt auf das freie Ende links, also schwingt das Brett auf und ab." },
    rod: { name: "Pleuel", note: "Eine dünne Stange vom Tretschemel zum Stift an der Scheibe. Sie neigt sich erst in die eine, dann in die andere Richtung, während sich die Scheibe dreht." },
    pin: { name: "Kurbelzapfen", note: "Der Stift auf der Vorderseite der Scheibe. Er läuft im Kreis herum. Achte auf ihn." },
    disc: { name: "Scheibe", note: "Eine schwere runde Platte auf einer Welle. Der dunkle Streifen zeigt, wie weit sie sich gedreht hat. Ihr Gewicht trägt sie über die zwei Momente hinweg, in denen die Stange sie nicht drehen kann." }
  },
  controls: { r: { label: "Abstand des Stifts von der Mitte", presets: { 30: "Nah", 45: "Mittel", 75: "Weit", 106: "Ganz weit" } } },
  readouts: { t: "Tretschemel", s: "Ausschlag", n: "Scheibe" },
  how: [
    "Der Stift läuft im Kreis herum. Die Stange zieht das Ende des Tretschemels nach oben und schiebt es nach unten, also schwingt das Brett auf seinem Gelenk. Eine Umdrehung der Scheibe ergibt einen Hub nach unten und einen nach oben.",
    "Am oberen und unteren Ende jedes Hubs zeigt die Stange genau auf die Mitte der Scheibe. Dann kann Schieben entlang der Stange die Scheibe nicht drehen, also trägt das eigene Gewicht der Scheibe sie darüber hinweg. Deshalb ist die Scheibe schwer.",
    "Probiere „Nah“ aus, dann „Mittel“, dann „Weit“. Ein Stift nah an der Mitte lässt den Tretschemel nur wenig schwingen. Ein Stift weit außen lässt ihn weit schwingen. Achte auf die Anzeige des Ausschlags."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Im Modell dreht der Geschwindigkeitsregler die Scheibe, und der Tretschemel folgt ihr, was dieselbe Bewegung ergibt wie ein Fuß, der den Tretschemel antreibt. Ein echter Fuß bräuchte das Gewicht der Scheibe, um die zwei Totpunkte zu überwinden. Der Pfosten, die Welle, der Sockel, der Gelenkblock, die Stifte und alle Maße sind erfunden.",
  values: { " turns": " Umdrehungen" },
  text: "Die hin- und hergehende Kurvenbewegung des Tretschemels gibt der Scheibe eine Kreisbewegung. Anstelle der Scheibe kann eine Kurbel eingesetzt werden."
});
