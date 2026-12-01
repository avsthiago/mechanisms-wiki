M507.tr(242, {
  title: "Bandbremse",
  lede: "Ein Band liegt um ein Rad, und ein Hebel zieht es fest. Je stärker du am Hebel ziehst, desto fester greift das Band und desto langsamer dreht sich das Rad. Kräne halten damit eine schwere Last, die nach unten läuft.",
  alt: "Ein großes Rad auf einer kurzen Welle, mit einem flachen Band um den Rand. Die beiden Enden des Bandes sind an einem Hebel befestigt, der nach rechts absteht. Ein roter Streifen markiert das Rad.",
  parts: {
    wheel: { name: "Bremsrad", note: "Das Rad, das gebremst werden soll. Achte auf den roten Streifen, um zu sehen, wie schnell es sich dreht." },
    strap: { name: "Band", note: "Ein flaches Band um das Rad. Wird es festgezogen, reibt es am Rand und bremst das Rad." },
    lever: { name: "Hebel", note: "Dreht sich um einen festen Stift. Beide Enden des Bandes sind daran befestigt, nahe bei diesem Stift." }
  },
  controls: { pull: { label: "Zug am Hebel", presets: { 0: "Loslassen", 30: "Leicht", 75: "Stark" } } },
  speed: { label: "Raddrehzahl bei losem Band", unit: "U/min" },
  readouts: { w: "Rad", t: "Zug am Band" },
  how: [
    "Das Rad dreht sich, und das Band liegt um es herum. Das Band hat zwei Enden. Beide sind am Hebel befestigt, eines auf jeder Seite des Hebelstifts. Wenn du das Ende des Hebels nach unten ziehst, dreht sich der Hebel um seinen Stift.",
    "Durch das Drehen des Hebels wandern die beiden Stifte so, dass das Band für die Schlinge, die es bilden muss, zu kurz wird. Es drückt das Rad zusammen. Die Reibung zwischen Band und Rand hält das Rad zurück. Ein stärkerer Zug gibt einen stärkeren Druck.",
    "Probiere Loslassen, dann Leicht, dann Stark. Bei leichtem Zug wird das Rad nur langsamer. Bei starkem Zug bleibt es stehen. Lass wieder los, und es wird schneller."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt nur das Rad, das Band und den Hebel. Der Ständer, der Stift, um den sich der Hebel dreht, die Welle und die Größen sind erfunden. Etwas muss das Rad antreiben, deshalb gibt das Modell ihm einen gleichmäßigen Antrieb, wie ihn eine nach unten laufende Last gäbe. Wie das Rad langsamer wird, ist eine einfache Schätzung und keine Messung.",
  values: {},
  text: "Eine Bremse, wie sie bei Kränen und Hebezeugen verwendet wird. Zieht man das Ende des Hebels nach unten, so werden die Enden des Bremsbandes aufeinander zu gezogen, und das Band wird auf dem Bremsrad festgezogen."
});
