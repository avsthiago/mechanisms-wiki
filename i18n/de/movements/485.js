M507.tr(485, {
  title: "Gewöhnliche Windmühle",
  lede: "Der Wind bläst geradewegs auf die Mühle zu, und doch drehen sich die Flügel. Das klappt, weil jeder Flügel schräg gestellt ist.",
  alt: "Turmwindmühle mit vier Gitterflügeln auf einer waagerechten Welle. Streifen zeigen den Wind, der auf die Flügelflächen bläst.",
  parts: {
    sails: { name: "Flügel", note: "Vier Holzrahmen, mit Tuch bespannt. Jeder ist ein wenig verdreht, wie ein Ventilatorblatt." },
    shaft: { name: "Windwelle", note: "Dreht sich mit den Flügeln. Im Inneren der Mühle würde sie die Maschinen antreiben." },
    tower: { name: "Turm und Kappe", note: "Halten die Flügel oben und richten sie in den Wind." }
  },
  controls: { angle: { label: "Flügelwinkel", presets: { "0": "Flach zum Wind", "20": "Üblich", "45": "Stärkster Schub", "90": "Kantenstellung" } } },
  readouts: { w: "Wind", a: "Flügelwinkel", r: "Flügel" },
  speed: { label: "Wind", unit: " von 30" },
  how: [
    "Der Wind bläst geradewegs auf die Vorderseite der Mühle. Wären die Flügel flache Bretter, die dem Wind zugewandt sind, würde er die Mühle nur nach hinten drücken. Nichts würde sich drehen.",
    "Darum ist jeder Flügel ein wenig verdreht. Jetzt trifft der Wind ihn schräg und gleitet zur Seite ab. Gleitet der Wind in die eine Richtung, drückt er den Flügel in die andere. Alle vier Flügel sind gleich verdreht, also werden alle in dieselbe Richtung herumgedrückt.",
    "Probiere den Regler aus. Bei 0 Grad stehen die Flügel flach zum Wind, und nichts dreht sich. Bei 90 Grad stehen sie auf der Kante, und der Wind gleitet vorbei. Dazwischen drehen sie sich."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Geschwindigkeit folgt einer einfachen Regel, nach der sie bei 45 Grad am größten ist. Echte Flügel stehen in einem kleineren Winkel, weil ein Flügel, der sich schon bewegt, den Wind anders trifft.",
  values: {},
  text: "Gewöhnliche Windmühle, die die Erzeugung einer Kreisbewegung durch die unmittelbare Wirkung des Windes auf die schrägen Flügel zeigt."
});
