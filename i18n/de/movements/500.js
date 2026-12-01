M507.tr(500, {
  title: "Magdeburger Manometer",
  lede: "Der Druck schiebt eine dünne Metallscheibe um ein winziges Stück nach oben. Ein Hebel und zwei Zahnräder machen aus diesem winzigen Schub einen großen Ausschlag des Zeigers.",
  alt: "Ein Manometer von vorn gesehen. Eine gewellte Scheibe unten schiebt eine Stange nach oben gegen ein Zahnsegment, das ein Ritzel mit dem Zeiger über einem Zifferblatt dreht.",
  parts: {
    A: { name: "Scheibe", note: "Eine dünne, gewellte Metallscheibe, an ihrem Rand fest eingespannt. Die Flüssigkeit oder das Gas drückt von unten auf sie." },
    rod: { name: "Stößelstange", note: "Gibt den Schub der Scheibe nach oben an das Zahnsegment weiter." },
    e: { name: "Zahnsegment", note: "Ein Stück eines großen Zahnrads. Es schwingt auf einem Stift nahe am unteren Ende." },
    out: { name: "Ritzel und Zeiger", note: "Ein kleines Zahnrad, an dem der Zeiger befestigt ist. Das Segment dreht es." },
    dial: { name: "Zifferblatt", note: "Die Skala, über die sich der Zeiger bewegt, von 0 bis 10." }
  },
  controls: { pressure: { label: "Druck", unit: " von 10", presets: { "0": "Leer", "5": "Halb", "10": "Voll" } } },
  readouts: { p: "Druck", s: "Drehung des Segments", o: "Drehung des Zeigers" },
  how: [
    "Die Flüssigkeit oder das Gas, das du messen willst, wird unter die Scheibe eingelassen. Die Scheibe ist rundherum am Rand gehalten, also kann sich nur die Mitte bewegen. Mehr Druck wölbt sie stärker. Die Wellen im Metall machen sie federnd, also geht sie zurück, wenn der Druck sinkt.",
    "Diese Wölbung ist viel zu klein, um sie zu sehen. Also gibt eine Stange sie an einen Hebel mit Zähnen an seinem Ende weiter, ein Segment genannt. Die Zähne sind viel weiter vom Drehstift entfernt als die Stange, also bewegen sie sich viel weiter.",
    "Dann machen die Zahnräder die Bewegung noch einmal größer. Das Segment ist ein Stück eines großen Zahnrads und dreht ein kleines Zahnrad auf der Spindel des Zeigers. Das kleine Zahnrad hat viel weniger Zähne, also dreht sich der Zeiger viel weiter, als das Segment schwingt. Ein kleiner Ausschlag schickt den Zeiger fast ganz um das Zifferblatt."
  ],
  note: "Dieses Modell ist nach Browns Beschreibung nachgebaut. Die Scheibe bewegt sich hier viel mehr als in einem echten Manometer, damit du es sehen kannst. Das Gehäuse, die Größen, die Zähnezahl und die Skala von 0 bis 10 sind erfunden.",
  values: {}
});
