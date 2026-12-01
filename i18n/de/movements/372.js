M507.tr(372, {
  title: "Whites Dynamometer",
  lede: "Ein Dynamometer misst, wie viel Kraft eine Maschine zum Drehen braucht. Hier läuft die Kraft durch vier Kegelräder, die in einem Reif sitzen. Der Zug am Reif zeigt, wie schwer die Maschine anzutreiben ist, und ein hängendes Gewicht misst ihn.",
  alt: "Eine waagerechte Welle zwischen zwei senkrechten Pfosten. In der Mitte bilden vier gleiche Kegelräder ein Quadrat: zwei auf der Welle und zwei darüber und darunter. Ein breiter Reif um sie trägt das obere und das untere Rad. Ein Gurt am Reif hält einen Stapel Gewichte. Rechts hat eine Trommel außerhalb des Pfostens einen Bremsgurt mit einem Gewicht an einem Ende.",
  parts: {
    shaft: { name: "Antriebswelle", note: "Wird von der Kurbel gedreht. Das linke Kegelrad ist darauf befestigt." },
    output: { name: "Getriebenes Rad und Trommel", note: "Das rechte Kegelrad dreht sich lose auf der Welle, mit einer Trommel auf seiner Hülse. Es dreht sich entgegengesetzt zur Welle. Achte auf die rote Markierung auf der Trommel." },
    hoop: { name: "Reif", note: "Ein Rahmen, der sich frei in der Mitte der Welle drehen könnte. Er trägt das obere und untere Rad auf Stiften. Das Gewicht hält ihn still." },
    planets: { name: "Räder im Reif", note: "Das obere und das untere Kegelrad. Sie drehen sich auf ihren Stiften und geben die Drehung vom linken Rad an das rechte weiter." },
    weight: { name: "Gurt und Gewichte", note: "Ein Gurt, der um den Reif gewickelt ist. Die Gewichte daran halten den Reif still. Je mehr Gewicht nötig ist, desto mehr Kraft läuft hindurch." },
    brake: { name: "Bremse", note: "Ein Gurt, der auf der Trommel reibt und von seinem Gewicht festgezogen wird. Er steht für die Maschine, die angetrieben wird." }
  },
  controls: { load: { label: "Bremsgewicht", options: { low: "Leicht", mid: "Mittel", high: "Schwer" } } },
  readouts: { rpm: "Welle", w: "Gewicht am Reif", p: "Leistung" },
  how: [
    "Dreh die Kurbel, und die Welle dreht das linke Kegelrad. Dieses Rad dreht das obere und das untere, und sie drehen das rechte Rad in die Gegenrichtung. Das rechte Rad treibt die Trommel an, und die Bremse an der Trommel steht für die Maschine, die geprüft wird.",
    "Das obere und das untere Rad sitzen im Reif. Je schwerer die Maschine zu drehen ist, desto stärker schieben sie den Reif mit der Welle herum. Der Gurt und die Gewichte halten ihn zurück. Bleibt der Reif still, misst das Gewicht daran den Schub. Bei gleichen Rädern ist der Schub auf den Reif doppelt so groß wie die Drehkraft, die hindurchgeht.",
    "Probiere eine leichte Bremse aus und dann eine schwere, und schau, wie sich die Gewichte am Reif ändern. Ändere dann das Tempo. Das Gewicht bleibt gleich, aber die Leistung steigt, denn Leistung ist der Schub mal die Geschwindigkeit."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Kurbel, die Trommel und Bremse, der Gurt und die Gewichte, die Stifte und die Nabe im Reif, der Sockel, die Größen und die Zahl der Zähne sind erfunden. Browns Reif sitzt enger um die Räder. Hier ist er etwas größer, damit das obere und untere Rad ihn beim Drehen nicht berühren. Die Leistungsanzeige nimmt eine erfundene Größe für den Reif an und lässt die Reibung in den Rädern weg.",
  keep: ["Whites"],
  values: {},
  text: "Whites Dynamometer, zur Bestimmung der Kraft, die nötig ist, um irgendeinem Mechanismus eine Drehbewegung zu geben. Die beiden waagerechten Kegelräder sind in einem reifförmigen Rahmen angeordnet, der sich frei in der Mitte der waagerechten Welle dreht. Auf dieser Welle sitzen zwei senkrechte Kegelräder, die in die waagerechten greifen, das eine fest und das andere lose auf der Welle. Angenommen, der Reif werde festgehalten, so wird die einem der senkrechten Kegelräder gegebene Bewegung durch die waagerechten Räder auf das andere senkrechte übertragen; wird dem Reif aber erlaubt, sich zu drehen, so dreht er sich mit dem in Bewegung gesetzten senkrechten Rad, und die Kraft, die nötig ist, um ihn festzuhalten, entspricht der vom ersten Rad übertragenen, und ein an seinem Umfang befestigtes Band zeigt diese Kraft durch das Gewicht an, das nötig ist, um ihn still zu halten."
});
