M507.tr(151, {
  title: "Schnecke und Schrauben mit Rechts- und Linksgewinde",
  lede: "Eine kleine Schraube auf der oberen Welle, die Schnecke, dreht ein Zahnrad, das Schneckenrad. Das Rad sitzt auf einer langen Welle. Ihre linke Hälfte hat ein Gewinde in der einen Richtung, die rechte Hälfte in der anderen. Zwei Blöcke auf den Gewinden gleiten aufeinander zu oder voneinander weg, langsam und mit großer Kraft.",
  alt: "Eine lange, waagerechte Welle mit einem Gewinde nahe jedem Ende und einem hohen, dünnen Zahnrad in der Mitte. Über dem Rad sitzt eine kurze Schraube auf einer Welle, die auf dich zeigt und in einer runden Kurbelscheibe endet. Auf jedem Gewinde sitzt ein Block.",
  parts: {
    worm: { name: "Schnecke", note: "Eine kurze Schraube auf der oberen Welle, die das Rad antreibt. Ihr rundes Ende zeigt zu dir, mit einem roten Streifen, damit du die Umdrehungen zählen kannst." },
    wheel: { name: "Schneckenrad", note: "Es sitzt in der Mitte der langen Welle und wird von der Schnecke gedreht. Achte auf den roten Zahn, der langsam herumwandert." },
    screw: { name: "Angetriebene Welle", note: "Das Gewinde ihrer linken Hälfte ist in der einen Richtung gewunden. Das Gewinde ihrer rechten Hälfte ist in der anderen Richtung gewunden. Die roten Streifen zeigen, dass sie sich dreht." },
    nuts: { name: "Muttern", note: "Zwei violette Blöcke, einer auf jedem Gewinde. Sie können sich nicht drehen, also schieben die Gewinde sie an der Welle entlang. Achte darauf, wie sie sich bewegen." }
  },
  controls: { dir: { label: "Dreh die Schnecke, sodass die Muttern", options: { in: "zusammenlaufen", out: "auseinanderlaufen" } } },
  readouts: { turns: "Schnecke", gap: "Abstand" },
  speed: { label: "Drehzahl der Schnecke", unit: " U/min" },
  how: [
    "Dreh das Kurbelende der oberen Schraube, der Schnecke. Ihr Gewinde schiebt die Zähne des Rads weiter, einen Zahn pro Umdrehung. Das Rad dreht sich also viel langsamer als die Schnecke.",
    "Das Rad ist an einer langen Welle befestigt, also dreht sich die Welle mit. Die linke Hälfte der Welle hat ein Gewinde in der einen Richtung. Die rechte Hälfte hat ein Gewinde in der anderen Richtung. Jeder Block, Mutter genannt, kann sich nicht drehen. Das Gewinde schiebt ihn an der Welle entlang. Die beiden Gewinde schieben in entgegengesetzte Richtungen, also bewegen sich die Muttern zusammen oder auseinander.",
    "Die Schnecke ist schnell und die Muttern sind langsam, also bewegen sich die Muttern bei jeder Umdrehung der Schnecke nur winzig weit. Probiere „zusammenlaufen“ aus, dann „auseinanderlaufen“, und achte auf den Abstand zwischen den Muttern."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Der Sockel, die Pfosten an den Enden der langen Welle, die Platte, die die Schnecke hält, die Schiene, die die Muttern am Drehen hindert, die Kurbelscheibe und die Maße sind erfunden. Das Rad hat einfache gerade Zähne, wie gezeichnet. Die Muttern bleiben stehen, wenn sie das Ende der Gewinde erreichen. In einer echten Maschine würde die Schnecke dort klemmen.",
  values: { " turns": " Umdrehungen" },
  text: "Gleichförmige Kreisbewegung wird in gleichförmige, aber viel langsamere geradlinige Bewegung umgewandelt. Die Schnecke auf der oberen Welle, die auf das Zahnrad auf der Schraubenwelle wirkt, bewirkt, dass die Rechts- und Linksgewinde die Muttern auf sich je nach Drehrichtung aufeinander zu oder voneinander weg bewegen."
});
