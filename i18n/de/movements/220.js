M507.tr(220, {
  title: "Versetzte Kurbeln mit Schlitz",
  lede: "Zwei Wellen liegen nebeneinander, nicht in einer Linie. Ein Zapfen an der einen Kurbel gleitet in einem Schlitz der anderen auf und ab. Die erste Welle dreht sich gleichmäßig, aber die zweite wird schneller und langsamer.",
  alt: "Zwei parallele Wellen, die seitlich gegeneinander versetzt sind. Eine kurze Kurbel auf der vorderen Welle trägt einen Zapfen, der im langen Schlitz einer zweiten Kurbel auf der hinteren Welle sitzt.",
  parts: {
    drive: { name: "Antriebskurbel", note: "Sie dreht sich gleichmäßig und trägt den Zapfen im Kreis herum." },
    driven: { name: "Schlitzkurbel", note: "Sie hat einen langen Schlitz. Der Zapfen schiebt sie herum, und sie dreht sich in jeder Umdrehung schneller und langsamer." },
    pin: { name: "Kurbelzapfen", note: "Er sitzt fest an der Antriebskurbel und gleitet frei im Schlitz. Achte darauf, wie weit er von der zweiten Welle entfernt ist." }
  },
  controls: { gap: { label: "Abstand zwischen den Wellen", unit: " mm", presets: { "0": "Keiner", "14": "Klein", "28": "Mittel", "40": "Groß" } } },
  readouts: { in: "Antrieb", out: "Abtrieb", reach: "Zapfenweite" },
  how: [
    "Achte auf den roten Zapfen. Die Antriebskurbel trägt ihn im Kreis herum. Der Zapfen sitzt im Schlitz der zweiten Kurbel und schiebt diese mit herum.",
    "Während der Zapfen kreist, gleitet er im Schlitz entlang. Nahe der zweiten Welle hat er nur einen kurzen Hebel, darum schwingt die zweite Kurbel schnell. Weit von der Welle ist der Hebel lang, und die Kurbel dreht sich langsam. So wird die zweite Welle in jeder Umdrehung schneller und langsamer, während die erste gleichmäßig bleibt.",
    "Probiere den Regler für den Abstand aus. Ohne Abstand liegen die Wellen in einer Linie, und beide drehen sich gleich schnell. Probiere dann einen großen Abstand und sieh, wie die Anzeige Abtrieb schwankt."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeichnet die Wellen frei in der Luft, darum sind keine Lager gezeichnet. Die beiden Kurbeln liegen in benachbarten flachen Ebenen, und der Zapfen ist lang genug, um durch den Schlitz zu reichen. Alle Größen sind erfunden. Brown zeigt einen festen Abstand, und der Regler ist hinzugefügt.",
  values: {},
  text: "Die beiden Kurbelwellen sind in der Richtung parallel, liegen aber nicht in einer Linie miteinander. Die Drehung der einen überträgt die Bewegung mit veränderlicher Geschwindigkeit auf die andere, denn der Zapfen der einen Kurbel, die im Schlitz der anderen arbeitet, ändert ständig seinen Abstand von der Welle der letzteren."
});
