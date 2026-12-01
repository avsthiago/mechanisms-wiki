M507.tr(476, {
  title: "Dampfstrahlpumpe",
  lede: "Zwei Rohre tauchen ins Wasser und vereinigen sich zu einem Rohr, das über ihnen aufsteigt. Ein Dampfstrahl bläst in der Mitte der Gabelung nach oben und reißt das Wasser mit. Sie hat keine bewegten Teile, die sich abnutzen oder klemmen könnten.",
  alt: "Ein umgekehrtes Y aus Rohr, in der Mitte aufgeschnitten. Zwei Schenkel gehen ins Wasser hinab und treffen sich in einem Rohr, das nach oben führt. Ein dünneres Dampfrohr kommt rechts herunter, kreuzt einen Schenkel und biegt in die Mitte der Gabelung nach oben.",
  parts: {
    legs: { name: "Saugschenkel", note: "Die zwei Rohre, die ins Wasser hängen. Das Wasser steigt in beiden auf und trifft sich an der Gabelung." },
    neck: { name: "Druckrohr", note: "Das einzelne Rohr über der Gabelung. Das ganze Wasser aus beiden Schenkeln verlässt die Pumpe durch dieses Rohr nach oben." },
    steam: { name: "Dampfrohr", note: "Es bringt Dampf aus dem Kessel. Es biegt in der Mitte der Gabelung nach oben, mit seinem engen Ende geradewegs in das Druckrohr zeigend." }
  },
  controls: { jet: { label: "Dampf", options: { gentle: "Sanft", full: "Voll" } } },
  readouts: { q: "Fluss", v: "Gehoben" },
  closed: "Rohre",
  how: [
    "Dampf kommt durch das dünne Rohr rechts herunter, läuft innen quer durch einen Schenkel und biegt an der Gabelung nach oben. Er schießt aus dem engen Ende geradewegs durch das Druckrohr nach oben. Wasser steigt in beiden Schenkeln auf, trifft sich an der Gabelung und geht ebenfalls nach oben.",
    "Ein schneller Strahl reißt das Wasser neben sich mit. Der Dampf trifft auf das kalte Wasser, wird wieder zu Wasser und gibt seinen Stoß an den Strom ab. Das Wasser, das er fortträgt, wird von unten ersetzt, so fließt ein gleichmäßiger Strom. Das Dampfrohr sitzt genau in der Mitte der Gabelung und zeigt in dieselbe Richtung wie das Wasser, es steht also nicht im Weg.",
    "Probiere einen sanften Strahl aus, dann einen vollen. Sieh, wie schnell die Punkte in den Schenkeln aufsteigen. Wähle Geschlossen, um die Rohre so zu sehen, wie sie von außen aussehen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die vordere Hälfte der Rohre ist weggeschnitten, damit man hineinsieht, wie im Stich. Die Biegung des Dampfrohrs ist vereinfacht, und die Größen, Geschwindigkeiten und Durchflusszahlen sind erfunden. Die Punkte zeigen das Wasser und den Dampf.",
  values: { " L/min": " L/min", " L": " L" },
  text: "Ein weiterer Apparat, der nach demselben Grundsatz wie der vorige arbeitet. Er heißt Dampfstrahlpumpe (Lansdells Patent). A ist das Strahlrohr; B, B sind zwei Saugrohre, die mit dem Druckrohr C gabelförmig verbunden sind. Das an der Gabelung eintretende Dampfstrahlrohr bietet dem Aufsteigen des Wassers kein Hindernis, das sich in ununterbrochenem Strom nach oben bewegt."
});
