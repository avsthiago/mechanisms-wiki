M507.tr(129, {
  title: "Chinesische Winde",
  lede: "Ein Seil wickelt sich auf den dicken Teil einer Trommel, während es sich vom dünnen Teil abwickelt. Eine Rolle mit Haken hängt in der Seilschlaufe dazwischen. Der Haken steigt bei jeder Umdrehung der Kurbel nur ein wenig, darum kann er eine sehr schwere Last heben.",
  alt: "Eine Trommel mit einer dicken und einer dünnen Hälfte dreht sich zwischen zwei aufrechten Pfosten. Ein Seil läuft von der dicken Hälfte nach unten unter eine Rolle mit Haken und wieder hinauf zur dünnen Hälfte.",
  parts: {
    handle: { name: "Kurbel", note: "Ein Griff am Ende der Trommel. Dreh ihn, dann dreht sich die ganze Trommel." },
    barrel: { name: "Trommel", note: "Eine dicke und eine dünne Hälfte auf derselben Achse, beide drehen sich also zusammen. Auf beide ist Seil gewickelt." },
    rope: { name: "Seil", note: "Ein Seil. Es wickelt sich auf die dicke Hälfte und von der dünnen ab, und die Schlaufe dazwischen hält die Rolle." },
    pulley: { name: "Rolle", note: "Ein Rad, das in der Schlaufe hängt. Es dreht sich langsam, weil sich die zwei Seiten des Seils in entgegengesetzte Richtungen bewegen." },
    block: { name: "Haken", note: "Der Rahmen unter der Rolle, mit einem Haken für die Last. Achte darauf, wie langsam er steigt." }
  },
  controls: { small: { label: "Dünne Hälfte der Trommel", options: { "27": "Fast so dick", "22": "Etwas dünner", "18": "Dünner", "12": "Viel dünner" } } },
  readouts: { t: "Kurbel", h: "Hub des Hakens" },
  how: [
    "Dreh die Kurbel. Die Trommel dreht sich, und das Seil wickelt sich auf die dicke Hälfte. Im selben Moment wickelt es sich von der dünnen ab. Die Rolle hängt in der Schlaufe dazwischen und wird nach oben gezogen.",
    "Die dicke Hälfte nimmt mehr Seil auf, als die dünne abgibt. Die Schlaufe wird um den Unterschied kürzer, und diese Verkürzung teilen sich ihre zwei Seiten. Der Haken steigt also bei jeder Umdrehung um die Hälfte des Unterschieds zwischen den beiden Seillängen.",
    "Ein kleiner Hub pro Umdrehung heißt, dass eine kleine Handkraft eine große Last heben kann. Probiere die dünne Hälfte Fast so dick aus, dann Viel dünner, und achte auf den Hub des Hakens und die Zahl der Umdrehungen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die zwei Pfosten, der Sockel, die Kurbel und die Maße sind erfunden. Brown zeigt keinen Griff. Die Seilwindungen auf der Trommel bleiben beim Drehen gleich, nur die Längen der herabhängenden Seile werden berechnet. Das Seil neigt sich leicht von der Trommel zur Mitte der Rolle. Die gezeigten Umdrehungen sind so gewählt, dass der Haken die Trommel nicht berührt.",
  values: { " turns": " Umdrehungen" },
  text: "Chinesische Winde. Sie beruht auf denselben Grundsätzen wie die Mikrometerschraube 111. Die Bewegung der Rolle bei jeder Umdrehung der Winde ist gleich der halben Differenz zwischen dem größeren und dem kleineren Umfang der Windentrommel."
});
