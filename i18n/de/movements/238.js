M507.tr(238, {
  title: "Palettenhemmung",
  lede: "Ein sternförmiges Rad wird von einem schaukelnden Stück mit zwei Klauen gehalten. Bei jedem Schaukeln lässt es den Stern eine halbe Spitze weiterdrehen. Ein Pendel gibt den Takt an, darum bewegt sich das Rad in gleichmäßigen Schritten.",
  alt: "Ein kleines sechszackiges Sternrad dreht sich auf einem Stift. Unten rechts hängt ein großes flaches Stück in Form eines Hakens, auf einem Stift drehbar. Seine ebene Oberseite links fängt eine Spitze des Sterns, und die gekrümmte Spitze seines Arms reicht an der rechten Seite des Sterns hinauf, um eine andere zu fangen. Ein Pendel hängt am Drehpunkt.",
  parts: {
    star: { name: "Hemmungsrad", note: "Ein sternförmiges Rad, Hemmungsrad genannt. Ein Gewicht, nicht gezeigt, versucht ständig, es zu drehen. Folge der roten Spitze, um es herumgehen zu sehen." },
    anchor: { name: "Paletten", note: "Das Stück schaukelt auf seinem Stift. Seine ebene Oberseite links und die hakenförmige Spitze seines Arms sind die beiden Klauen, Paletten genannt." },
    pend: { name: "Pendel", note: "Am Palettenstück befestigt, es schwingt mit ihm. Seine Länge bestimmt, wie schnell es schaukelt." }
  },
  controls: { len: { label: "Pendellänge", presets: { "120": "Kurz", "180": "Mittel", "240": "Lang" } } },
  readouts: { beat: "Schläge", star: "Stern" },
  how: [
    "Das Gewicht versucht, das Sternrad gegen den Uhrzeigersinn zu drehen. Eine Spitze des Sterns ruht auf der ebenen Oberseite des Palettenstücks und kann sich nicht bewegen. Das Pendel schwingt das Stück in die andere Richtung, die ebene Oberseite fällt weg, und der Stern dreht sich.",
    "Beim Schaukeln des Stücks schwingt sein hakenförmiger Arm auf der fernen Seite des Sterns herein. Eine zweite Spitze läuft in den Haken und wird gestoppt. Schwingt das Pendel zurück, geht der Haken heraus, und die ebene Oberseite kommt wieder hoch, um die nächste Spitze zu fangen. Jeder Ausschlag lässt den Stern um eine halbe Spitze weiterrücken. Wenn du genau hinsiehst, bemerkst du, dass der Stern jedes Mal ein wenig zurückgeschoben wird, bevor er weiterrückt.",
    "Das Pendel bestimmt den Takt. Ein langes Pendel schwingt langsamer, darum kommen die Schläge weiter auseinander, und der Stern dreht sich langsamer. Probiere Kurz aus, dann Lang, und zähle die Schläge."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Das Pendel, die Stifte, die Grundplatte und das Gewicht, das den Stern antreibt (weggelassen), sind erfunden. Die Spitzen des Sterns wurden länger gemacht und der Haken wurde etwas näher herangeholt, damit beide Klauen die Spitzen erreichen. In einer echten Uhr gibt jeder Stoß einer Spitze dem Pendel auch einen kleinen Anstoß, der es in Gang hält. Hier gilt das Pendel als schwer, es schwingt also gleichmäßig, und die Anstöße fehlen.",
  values: { " a min": " pro Minute" },
  text: "Eine Hemmung. D ist das Hemmungsrad, und C und B sind die Paletten. A ist die Achse der Paletten."
});
