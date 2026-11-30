M507.tr(387, {
  title: "Selbstausgleichende Kaitreppe",
  lede: "Eine Leiter verbindet eine Kaimauer mit einem schwimmenden Boot. Sinkt die Flut, sinkt das Boot, und die Leiter wird immer schräger. Ihre Stufen bleiben die ganze Zeit waagerecht, sodass man immer sicher darauf stehen kann.",
  alt: "Eine Kaimauer mit einem Geländer rechts und ein Boot auf dem Wasser links. Eine Leiter aus zwei langen Balken, einer über dem anderen, läuft von einem Pfosten an der Kaimauer zu einem Pfosten am Boot. Waagerechte Stufen hängen zwischen den unteren Balken, jede von einer schrägen Stange am oberen Balken gehalten.",
  parts: {
    posts: { name: "Kaipfosten", note: "Senkrechte Pfosten am Rand der Kaimauer. Die Leiterbalken drehen sich auf Stiften darin." },
    bars: { name: "Wangen und Handläufe", note: "Die unteren Balken tragen die Stufen, die oberen sind die Handläufe. Die vier Balken und die zwei Paare Pfosten bilden einen Rahmen, dessen Seiten parallel bleiben." },
    steps: { name: "Stufen", note: "Jede Stufe dreht sich auf einem Stift an ihrer Hinterkante. Achte auf den roten Streifen auf einer Stufe: Sie bleibt waagerecht." },
    rods: { name: "Stangen", note: "Jede Stange hängt am Handlauf und hält die Vorderkante einer Stufe." },
    boat: { name: "Boot und seine Pfosten", note: "Schwimmt mit der Flut auf und ab. Seine Pfosten bleiben senkrecht, und es treibt etwas heran, während sich die Leiter neigt." }
  },
  controls: { low: { label: "Wie weit die Flut fällt", presets: { "50": "Ein wenig", "110": "Normal", "140": "Viel" } } },
  speed: { label: "Flutgeschwindigkeit", unit: " pro Minute" },
  readouts: { t: "Flut gefallen", s: "Neigung der Leiter" },
  how: [
    "Bei Hochwasser ist das Boot auf Höhe der Kaimauer, und die Leiter liegt flach. Fällt das Wasser, sinkt das Boot, und das ferne Ende der Leiter geht nach unten. Die Stufen bleiben trotzdem waagerecht.",
    "Jede Stufe dreht sich auf einem Stift an ihrer Hinterkante im unteren Balken. Eine Stange hängt vom Handlauf genau über diesem Stift und hält die Vorderkante. Die Stange, die Stufe und das Stück Pfosten zwischen den Balken bilden ein Dreieck, das seine Form nicht ändern kann. Die Balken schieben dieses Dreieck nur entlang, ohne es zu drehen, weil die Pfosten am Boot wie die an der Kaimauer senkrecht bleiben.",
    "Probiere eine kleine Flut aus, dann eine große. Die Leiter neigt sich weiter, aber die rote Stufe bleibt waagerecht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut, die die Leiter bei Hoch- und Niedrigwasser zeigt. Hier bewegt sich die Flut zwischen den beiden. Das Boot darf beim Neigen der Leiter zur Kaimauer hin treiben, da sich die Leiter nicht dehnen kann. Die Breite der Leiter, die Stifte, die Kaimauer und alle Größen sind erfunden.",
  values: {},
  text: "Selbstverstellende Stufenleiter für Kaianlagen mit Tidenhub. Die Stufen sind an einer Kante in hölzerne Balken eingezapft, die Wangen bilden, und ihre andere Kante wird von Stangen getragen, die an Balken hängen, die Handläufe bilden. Die Stufen bleiben waagerecht, welche Lage die Leiter auch einnimmt."
});
