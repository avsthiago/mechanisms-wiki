M507.tr(444, {
  title: "Hydraulischer Widder",
  lede: "Wasser, das aus einem Behälter hinunterläuft, wird immer wieder plötzlich gestoppt. Jedes Mal drückt sein Schwung ein wenig Wasser in ein Gefäß voller Luft. Die gepresste Luft wirft einen Strahl höher als der Behälter, aus dem alles kam, ohne Pumpe und ohne Motor.",
  alt: "Zeichnung im Schnitt. Ein Behälter oben links speist ein Rohr, das nach unten und am Boden entlang zu einem Kasten läuft. Am Kasten sitzen zwei Ventile: rechts ein Abfallventil mit einem Kugelgewicht, links ein Ventil, das in ein rundes, mit Luft über Wasser gefülltes Gefäß mündet. Ein dünnes Rohr steigt aus dem Wasser durch die Oberseite des Gefäßes und wirft einen Strahl. Alles steht in einem flachen Becken mit Wasser.",
  parts: {
    body: { name: "Behälter und Treibrohr", note: "Wasser fällt aus dem Behälter durch dieses lange Rohr. Das bewegte Wasser darin leistet die Arbeit." },
    waste: { name: "Abfallventil", note: "Es hängt durch sein Gewicht offen und lässt Wasser ins Becken laufen. Läuft das Wasser schnell genug, wird es hochgerissen und schlägt zu. Achte auf die rote Kugel." },
    delivery: { name: "Druckventil", note: "Lässt Wasser ins Luftgefäß hinauf, aber nie zurück. Es öffnet sich kurz nachdem das Abfallventil zugeschlagen ist." },
    vessel: { name: "Luftgefäß und Strahlrohr", note: "Oben eingeschlossene Luft wird wie eine Feder gepresst. Sie drückt zwischen den Schlägen weiter Wasser aus dem Strahlrohr." }
  },
  controls: { w: { label: "Gewicht am Abfallventil", options: { light: "Leicht", medium: "Mittel", heavy: "Schwer" } } },
  speed: { label: "Zeitgeschwindigkeit" },
  readouts: { jet: "Strahlhöhe", v: "Rohrströmung", b: "Schläge" },
  closed: "Widder",
  how: [
    "Der Behälter steht über dem Becken. Wasser läuft durch das lange Rohr und rechts durch das Abfallventil hinaus. Es wird immer schneller. Läuft es schnell genug, reißt es das Abfallventil hoch und schlägt es zu.",
    "Das bewegte Wasser im Rohr kann nicht sofort anhalten. Es drückt weiter, öffnet das andere Ventil und presst etwas Wasser ins Luftgefäß. Das presst die Luft zusammen. Dann bleibt das Wasser stehen, prallt ein wenig zurück, und das Gewicht lässt das Abfallventil wieder aufklappen. Ein neuer Schlag beginnt.",
    "Die gepresste Luft drückt ständig Wasser das dünne Rohr hinauf, also bleibt der Strahl gleichmäßig. Seine Spitze liegt höher als das Wasser im Behälter. Probiere ein leichtes Gewicht aus, dann ein schweres, und achte auf die Schläge und den Strahl. Wähle Geschlossen, um den Widder so zu sehen, wie er von außen aussieht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Rohre und der Ventilkasten sind eckig gezeichnet und in der Mitte aufgeschnitten. Die Ventilführung, die Rinne und die Größen der Teile sind erfunden. Die Bewegung ist aus dem Gefälle, der Länge des Rohrs und dem Luftdruck im Gefäß berechnet. Echtes Wasser kommt in einer Druckwelle viel schneller zum Stehen als hier gezeigt. Hier wird das Wasser im Rohr als ein fester Klumpen behandelt.",
  values: { " a min": " pro Minute" },
  text: "Montgolfiers hydraulischer Widder. Ein kleines Wassergefälle wird dazu gebracht, einen Strahl auf große Höhe zu werfen oder eine Versorgung in großer Höhe zu liefern. Das rechte Ventil wird durch ein Gewicht oder eine Feder offen gehalten. Der Strom, der in Richtung des Pfeils durch das Rohr fließt, entweicht dadurch, bis sein Druck den Widerstand von Gewicht oder Feder überwindet und es schließt. Beim Schließen dieses Ventils überwindet der Schwung des Stroms den Druck auf das andere Ventil, öffnet es und wirft eine Menge Wasser in die kugelförmige Luftkammer. Durch die Ausdehnungskraft der Luft darin wird der aufsteigende Strahl aus der Düse aufrechterhalten. Tritt Gleichgewicht ein, öffnet sich das rechte Ventil, und das linke schließt sich. So wird durch die abwechselnde Wirkung der Ventile bei jedem Hub eine Menge Wasser in die Luftkammer gehoben, und die Elastizität der Luft sorgt für einen gleichmäßigen Ausfluss."
});
