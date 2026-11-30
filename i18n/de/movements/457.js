M507.tr(457, {
  title: "Schwengelbrunnen",
  lede: "Eine lange Stange liegt auf einem Pfosten, am kurzen Ende hängt ein schweres Gewicht. Der Eimer hängt am langen Ende und wird in den Brunnen hinabgelassen. Das Gewicht hilft beim Heben, ein voller Eimer lässt sich also leichter hochziehen.",
  alt: "Eine lange Stange steigt von einem Baumpfosten links schräg an. Ein Seil hängt an ihrer Spitze und trägt einen Eimer über einem runden Brunnen. Ein Gewichtsblock hängt rechts am kurzen Ende der Stange.",
  parts: {
    pole: { name: "Stange", note: "Sie liegt auf dem Pfosten und kippt wie eine Wippe. Die rote Markierung ist das Ende des Seils. Achte darauf, wie es auf und ab geht." },
    weight: { name: "Gegengewicht", note: "Es hängt am kurzen Ende. Es zieht dieses Ende nach unten, so geht das Eimerende nach oben." },
    rope: { name: "Seil", note: "Es hängt am langen Ende der Stange und hält den Eimer." },
    bucket: { name: "Eimer", note: "Er geht in den Brunnen hinab, füllt sich mit Wasser und kommt wieder herauf." }
  },
  controls: { cw: { label: "Gegengewicht", options: { none: "Keins", half: "Halbe Last", full: "Volle Last" } } },
  readouts: { hand: "Hand", fill: "Eimer" },
  how: [
    "Die Stange kippt auf dem Pfosten wie eine Wippe. Das lange Ende trägt den Eimer. Das kurze Ende trägt ein schweres Gewicht. Geht ein Ende nach unten, geht das andere nach oben.",
    "Ein voller Eimer wiegt etwa doppelt so viel wie das Gewicht. Ein leerer Eimer wiegt weniger als das Gewicht. Du ziehst also nach unten, um den leeren Eimer zu versenken. Das Gewicht übernimmt dann die Hälfte der Arbeit, ihn wieder hochzuheben.",
    "Probiere Keins aus, dann Halbe Last, dann Volle Last. Achte auf die Anzeige Hand, wenn der Eimer voll ist."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Stange, der Pfosten, der Brunnen, das Seil und die Gewichte von Eimer und Gegengewicht sind erfunden. Das Auf und Ab wird von einem gleichmäßigen Takt angetrieben statt von einem Menschen. Das Wasser wird oben in eine kleine Rinne gekippt.",
  values: { " kg down": " kg nach unten", " kg up": " kg nach oben" },
  text: "Übliche Art, Wasser aus Brunnen von geringer Tiefe zu heben. Das Gegengewicht entspricht etwa der Hälfte des zu hebenden Gewichts, so dass der Eimer leer nach unten gezogen werden muss und beim Hochheben, wenn er voll ist, vom Gegengewicht unterstützt wird."
});
