M507.tr(231, {
  title: "Schleppkurbel",
  lede: "Zwei Kurbeln auf getrennten Wellen sind durch eine Lasche verbunden. Dreht sich die eine Welle, schleppt die Lasche die andere Kurbel ganz mit herum. Die zweite Welle dreht sich schneller und langsamer als die erste.",
  alt: "Zwei parallele Wellen nebeneinander, aber nicht in einer Linie. Jede trägt eine Kurbel, und eine lange Lasche verbindet die Enden der beiden Kurbeln.",
  parts: {
    drive: { name: "Antriebskurbel", note: "Sie sitzt fest auf der ersten Welle, die sich gleichmäßig dreht." },
    link: { name: "Lasche", note: "Ein Stab, der die Enden der beiden Kurbeln verbindet. Er zieht die zweite Kurbel herum." },
    driven: { name: "Abtriebskurbel", note: "Sie sitzt fest auf der zweiten Welle. Sie dreht sich ganz herum, aber nicht gleichmäßig." },
    pin: { name: "Zapfen", note: "Sie halten die Lasche an den Kurbeln. Sieh zu, wie sie herumgehen." }
  },
  controls: { gap: { label: "Abstand zwischen den Wellen", unit: " mm", presets: { "0": "Keiner", "15": "Klein", "25": "Mittel", "40": "Groß" } } },
  readouts: { in: "Antrieb", out: "Abtrieb" },
  how: [
    "Dreh die erste Welle und achte auf die Lasche. Sie ist am Ende jeder Kurbel befestigt, wenn also ein Zapfen herumgeht, muss der andere folgen. Die zweite Kurbel wird mit herumgeschleppt, jedes Mal eine ganze Umdrehung.",
    "Die beiden Wellen liegen nebeneinander, nicht in einer Linie. Darum zieht die Lasche die zweite Kurbel unter einem wechselnden Winkel. Zieht sie fast längs der Kurbel, dreht sich diese langsam. Zieht sie seitlich, dreht sie sich schnell. Die Anzeige Abtrieb geht auf und ab, während die Anzeige Antrieb gleich bleibt.",
    "Probiere den Regler für den Abstand aus. Ohne Abstand liegen die Wellen in einer Linie, und beide drehen sich gleich schnell. Je größer der Abstand, desto mehr wird die zweite Welle schneller und langsamer."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeichnet die Wellen frei in der Luft, darum sind keine Lager gezeichnet. Die Kurbeln und die Lasche liegen in getrennten flachen Ebenen, damit sie aneinander vorbeigehen, und die Zapfen sind lang gemacht, um sie zu verbinden. Alle Längen sind erfunden und so gewählt, dass beide Kurbeln ganz herumgehen können. Brown zeigt einen festen Abstand, und der Regler ist hinzugefügt.",
  values: {},
  text: "Schleppkurbelbewegung. Die Drehbewegung wird von einer Kurbel auf die andere übertragen."
});
