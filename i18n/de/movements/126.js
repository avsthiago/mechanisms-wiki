M507.tr(126, {
  title: "Winkelhebel",
  lede: "Ein Seil zieht gerade nach unten. Ein Hebel mit einer Ecke, Winkelhebel genannt, macht aus diesem Zug einen Zug zur Seite. So lässt sich ein Zug um die Ecke leiten, zum Beispiel von einem Pedal zu einer weit entfernten Bremse.",
  alt: "Eine Rolle oben links mit einem Seil darüber. Das rechte Seil hängt zu einem gebogenen Hebel in L-Form herab. Der Hebel dreht sich an seiner Ecke auf einem festen Stift. Sein anderes Ende zieht ein zweites Seil zur Seite.",
  parts: {
    pulley: { name: "Rolle", note: "Sie dreht sich auf einer festen Welle. Das Seil läuft darüber, also hebt ein Zug an der einen Seite die andere Seite." },
    rope: { name: "Seile", note: "Ein Seil hängt von der Rolle herab. Ein anderes führt nach rechts weg. Die roten Markierungen zeigen, wie weit sich jedes Seil bewegt." },
    crank: { name: "Winkelhebel", note: "Ein Hebel mit zwei Armen im rechten Winkel. Er dreht sich an seiner Ecke auf einem festen Stift." },
    pin: { name: "Stifte", note: "Der feste Stift an der Ecke und die Stifte, an denen die Seile befestigt sind. Achte auf die unteren: Sie laufen auf kleinen Bögen." }
  },
  controls: { b: { label: "Unterer Arm", options: { "60": "Kurz", "97": "Wie gezeichnet", "150": "Lang" } } },
  readouts: { in: "Seil nach unten", out: "Seil zur Seite", ang: "Hebeldrehung" },
  how: [
    "Der obere Arm des Winkelhebels ist an dem Seil befestigt, das von der Rolle hängt. Der untere Arm ist an einem zweiten Seil befestigt, das seitwärts läuft. Der Hebel dreht sich an seiner Ecke auf einem festen Stift.",
    "Wird das hängende Seil nach unten gezogen, geht der obere Arm nach unten, und der Hebel dreht sich. Der untere Arm schwingt nach rechts und zieht das Seil zur Seite. Ein langer Arm bewegt sich weiter als ein kurzer, darum legen die beiden Seile nicht dieselbe Strecke zurück.",
    "Probiere Kurz aus, dann Lang, und achte auf die Anzeigen. Ein längerer unterer Arm zieht das seitliche Seil weiter. Das hängende Seil bewegt sich so weit wie vorher."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Welle, die Pfosten hinter der Rolle und dem Hebelstift und der Sockel sind erfunden. Die Seile sind dick gezeichnet und laufen über den Rand hinaus weiter, wie in der Zeichnung. Der kurze und der lange untere Arm wurden zum Vergleich ergänzt.",
  text: "Ein Winkelhebel, der dazu dient, die Richtung einer beliebigen Kraft zu ändern."
});
