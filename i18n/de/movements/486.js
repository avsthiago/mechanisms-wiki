M507.tr(486, {
  title: "Senkrechte Windmühle",
  lede: "Eine Windmühle, die sich flach dreht, wie ein Karussell, auf einer senkrechten Welle. Ihre Flügel schwingen an Stiften, also fangen sie den Wind auf der einen Seite und gleiten auf der anderen mit der Kante voraus durch ihn zurück.",
  alt: "Von oben gesehen: sechs Arme an einer senkrechten, vierkantigen Welle. Am Ende jedes Arms hängt ein flacher Flügel an einem Stift. Streifen zeigen den Wind, der im Bild nach oben bläst.",
  parts: {
    sails: { name: "Flügel", note: "Flache Bretter, die an senkrechten Stiften schwingen. Jedes wendet dem Wind seine Fläche oder seine Kante zu." },
    arms: { name: "Arme", note: "Sechs Arme, oben und unten, die die Flügelstifte halten. Achte auf den Arm mit dem roten Streifen." },
    shaft: { name: "Welle", note: "Eine senkrechte Vierkantwelle, fest mit den Armen verbunden. Unten würde sie die Maschinen der Mühle antreiben." }
  },
  controls: { mode: { label: "Flügel", options: { pivot: "Beweglich", fixed: "Fest" } } },
  readouts: { r: "Mühle", s: "Flügel am roten Arm" },
  speed: { label: "Wind", unit: " von 30" },
  how: [
    "Der Wind bläst im Bild nach oben. Rechts bewegen sich die Flügel in dieselbe Richtung wie der Wind. Sie stehen quer dazu, also schiebt er sie voran, wie eine Hand, die eine Tür aufdrückt.",
    "Links kommen die Flügel gegen den Wind zurück. Hier ist jeder Flügel mit der Kante voraus gedreht, also gleitet er fast ohne Widerstand durch die Luft. Der Schub rechts ist viel größer als der Schub links, also dreht sich die Mühle weiter.",
    "Probiere feste Flügel aus. Jetzt können sie nicht schwingen. Die Flügel links werden genauso stark zurückgedrückt, wie die rechts vorangeschoben werden, und die Mühle bleibt stehen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die unteren Arme, der Sockel und die Größen sind erfunden. Hier legt eine Regel den Winkel jedes Flügels genau fest. Eine echte Mühle würde Anschläge an den Armen nutzen und die Flügel vom Wind schwenken lassen.",
  values: { "Fixed": "Fest", "Face on": "Fläche voraus", "Edge on": "Kante voraus", "Swinging": "Schwingend" },
  text: "Grundriss einer senkrechten Windmühle. Die Flügel sind so drehbar gelagert, dass sie beim Zurückkehren zum Wind ihre Kanten zeigen, der Wirkung des Windes aber ihre Flächen darbieten, dessen Richtung durch den Pfeil angegeben sein soll."
});
