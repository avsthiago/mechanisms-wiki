M507.tr(385, {
  title: "Russischer Türschließer",
  lede: "Zwei oben verbundene Stäbe halten ein Gewicht über einer Tür. Öffnet man die Tür, rücken die unteren Enden der Stäbe näher zusammen, und das Gewicht wird angehoben. Lässt man los, sinkt das Gewicht und drückt die Tür zu.",
  alt: "Zwei gerade Stäbe treffen sich oben an einem Gelenk, wie ein Dach. Ein birnenförmiges Gewicht hängt an einem Haken am Gelenk. Das untere Ende des einen Stabes sitzt auf einem senkrechten Stift an der Tür, das des anderen auf einem Stift an der Wand neben dem Türrahmen.",
  parts: {
    frame: { name: "Wandstift", note: "Ein senkrechter Stift, der sich in einer an der Wand befestigten Pfanne dreht. So können die Stäbe herumschwenken und der Tür folgen." },
    door: { name: "Tür und ihr Stift", note: "Die Tür schwingt in ihren Angeln. Ihr Stift dreht sich in einer an der Tür befestigten Pfanne, genau wie der Wandstift." },
    links: { name: "Stäbe", note: "Zwei Stäbe, oben durch einen Stift verbunden, ein sogenanntes Kniegelenk. Das rote Stiftende zeigt das Gelenk." },
    weight: { name: "Gewicht", note: "Hängt am Gelenk. Sein Fall schließt die Tür." }
  },
  controls: { open: { label: "Tür öffnen bis" } },
  readouts: { a: "Tür", h: "Gewicht oben", m: "Bewegt durch" },
  viewLabels: { top: "Von oben" },
  how: [
    "Ist die Tür zu, sind die beiden Stifte weit auseinander, und die Stäbe liegen flach geneigt, wie ein flaches Dach. Öffnest du die Tür, schwingt ihr Stift zum Wandstift hin. Die Stäbe stehen steiler, und das Gewicht steigt.",
    "Lässt du los, will das Gewicht sinken. Es kann nur sinken, wenn sich die Stäbe wieder neigen. Das drückt die beiden Stifte auseinander, und das geht nur, wenn die Tür zuschwingt. Die Stifte drehen sich in ihren Pfannen, damit die Stäbe der Tür folgen können.",
    "Je weiter die Tür aufgeht, desto höher steigt das Gewicht und desto stärker drückt es zurück. Probiere 45° aus, dann 120°, und vergleiche, wie hoch das Gewicht klettert."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt nur die Stäbe, das Gewicht und die Stifte. Die Tür, die Wand, die Pfannen und alle Größen sind erfunden. Die Tür wird für dich aufgedrückt und dann losgelassen. Ihre Schließgeschwindigkeit kommt vom Gewicht, von der Schwere der Tür und etwas Reibung in den Angeln.",
  keep: ["Hand"],
  values: { "hand": "Hand", "weight": "Gewicht", "shut": "zugefallen" },
  text: "Vorrichtung, die in Russland zum Schließen von Türen verwendet wird. Ein Stift ist in einer an der Tür befestigten Pfanne eingepasst und dreht sich darin, der andere ist ebenso am Rahmen befestigt. Beim Öffnen der Tür werden die Stifte einander genähert und das Gewicht wird gehoben. Das Gewicht schließt die Tür, indem es das Gelenk des Kniehebels einer geraden Linie zudrückt und so den Raum zwischen den Stiften erweitert."
});
