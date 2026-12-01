M507.tr(438, {
  title: "Barkers Mühle",
  lede: "In einen Trichter gegossenes Wasser läuft durch eine hohle, senkrechte Welle und tritt an den Enden gebogener Arme aus. Während die Strahlen in die eine Richtung schießen, wird die ganze Welle in die andere Richtung geschoben und dreht sich. So wird Wasser, das aus der Höhe fällt, zu einer drehenden Welle.",
  alt: "Eine hohle, senkrechte Welle mit einem Trichter oben und vier gebogenen Armen nahe dem Boden, auf einem Block stehend. Ein Winkel an einer Wand hält sie fest. Wasser fließt in den Trichter und spritzt aus den Enden der Arme.",
  parts: {
    funnel: { name: "Trichter", note: "Fängt das Wasser auf und schickt es in die Welle hinunter. Er dreht sich mit der Welle." },
    shaft: { name: "Hohle Welle", note: "Ein senkrechtes Rohr, das unten auf einer Spitze ruht und sich darum leicht dreht. Achte auf den roten Streifen, um zu sehen, wie sie sich dreht." },
    arms: { name: "Gebogene Arme", note: "Rohre, die das Wasser zur Seite hinaustragen. Jedes endet in einer Biegung, die den Strahl am Kreis entlang schießen lässt, nicht gerade hinaus." }
  },
  controls: { flow: { label: "Eingegossenes Wasser", presets: { 1: "Ein Rinnsal", 3: "Gleichmäßig", 5: "Voll" } } },
  readouts: { q: "Wasser", w: "Welle" },
  how: [
    "In den Trichter gegossenes Wasser fällt durch die hohle Welle in vier Arme. Am Ende jedes Arms biegt sich das Rohr, sodass das Wasser seitlich am Kreis entlang hinausspritzt.",
    "Das Wasser wird in die eine Richtung geschoben, also drückt es den Arm in die andere Richtung zurück. Das nennt man Rückstoß. Jeder der vier Arme wird entgegengesetzt zu seinem Strahl herumgeschoben, und die Welle dreht sich auf ihrer Spitze.",
    "Mehr Wasser bedeutet stärkere Strahlen und eine schnellere Drehung. Probiere ein Rinnsal aus, dann einen vollen Guss, und vergleiche, wie schnell der rote Streifen herumläuft."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Wand, ihr Winkel, der Block unter der Welle und die Rinne sind erfunden, damit die Mühle steht. Die Wassertropfen sind einfache Punkte, die durch ihr eigenes Gewicht fallen. Wie die Welle schneller wird, ist vereinfacht: Der Schub der Strahlen wird durch einen kleinen Widerstand ausgeglichen.",
  text: "Barkers Mühle oder Rückstoßmühle. Die Drehbewegung der hohlen Mittelwelle entsteht durch den Rückstoß des Wassers, das an den Enden ihrer Arme austritt. Die Drehung erfolgt in der Richtung, die dem Austritt entgegengesetzt ist."
});
