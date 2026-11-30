M507.tr(458, {
  title: "Rolle und zwei Eimer",
  lede: "Ein Seil läuft über ein Rad, an jedem Ende hängt ein Eimer. Geht ein Eimer nach unten, kommt der andere herauf. So holt man häufig Wasser aus einem Brunnen.",
  alt: "Eine kleine Hütte über einem Brunnen. Eine Rolle hängt am Dach. Ein Seil läuft darüber, an jedem Ende ein Eimer. Ein Eimer ist oben, der andere hängt tief im Brunnen.",
  parts: {
    pulley: { name: "Rolle", note: "Das Rad, über das das Seil läuft. Es dreht sich in die Richtung, in die sich das Seil bewegt. Achte auf die rote Markierung darauf." },
    rope: { name: "Seil", note: "Ein Seil mit einem Eimer an jedem Ende. Die roten Markierungen zeigen, wie es sich bewegt." },
    bucket: { name: "Eimer", note: "Sie füllen sich unten im Brunnen mit Wasser und werden oben geleert." }
  },
  controls: { load: { label: "Wasser im Eimer", options: { half: "Halb voll", full: "Voll" } } },
  readouts: { pull: "Nötiger Zug", lift: "Gehobenes Wasser" },
  how: [
    "Das Seil ist ein einziges Stück. Geht ein Eimer nach unten, muss der andere um dieselbe Strecke nach oben. Die Rolle lenkt das Seil nur um.",
    "Der volle Eimer ist schwerer als der leere, er will also fallen. Um ihn hochzuziehen, ziehst du am leeren Eimer nach unten. Du ziehst nur den Unterschied zwischen den beiden Gewichten.",
    "Probiere Halb voll aus, dann Voll. Sieh, wie sich die Anzeige Nötiger Zug ändert."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Hütte, der Schacht, das Wasser am Brunnengrund und die Gewichte sind erfunden. Ein gleichmäßiger Takt ersetzt den Menschen, der zieht. Die Stufe am Pfosten in Browns Bild ist als kleines Brett gezeigt.",
  values: { " kg": " kg" },
  text: "Die gewöhnliche Rolle mit Eimern zum Heben von Wasser; der leere Eimer wird nach unten gezogen, um den vollen hochzuheben."
});
