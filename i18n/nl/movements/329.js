M507.tr(329, {
  title: "Tandwielgeleider voor een zuigerstang",
  lede: "Een klein tandwiel rolt rond in een vaste ring met tanden die twee keer zo groot is. Eén punt op de rand van het kleine tandwiel gaat recht op en neer, zonder enig zijwaarts schommelen. De zuigerstang zit met een pen aan dat punt vast, dus hij heeft verder geen geleider nodig.",
  alt: "Een groot vliegwiel met vier spaken, en ervoor een vaste ring met tanden aan de binnenkant, gehouden door twee schuine poten. Een klein tandwiel, half zo breed, rolt in de ring, gedragen op een pen door een plaat op de hoofdas. Een rechtopstaande zuigerstang zit met een pen aan de rand van het kleine tandwiel vast en gaat omlaag in een cilinder.",
  parts: {
    crank: { name: "As, plaat en vliegwiel", note: "De hoofdas draait het vliegwiel en een ronde plaat. Een pen op de plaat draagt het kleine tandwiel in een cirkel rond." },
    wheel: { name: "Klein tandwiel", note: "Een tandwiel half zo breed als de ring. Het draait op de pen van de plaat en rolt rond in de ring." },
    ring: { name: "Vaste ring", note: "Een ring met tanden aan de binnenkant, stilgehouden door de twee poten. Het kleine tandwiel rolt erin rond." },
    rod: { name: "Zuigerstang", note: "Met een pen vast aan de rand van het kleine tandwiel. Hij gaat omlaag in de cilinder, waar de stoom de zuiger duwt." },
    dot: { name: "Rode stip", note: "Een punt op het kleine tandwiel. Kijk naar de lijn die hij tekent. Gebruik de keuze om hem te verplaatsen." }
  },
  controls: { k: { label: "Rode stip", options: { "1": "Op de rand", "0.5": "Halverwege naar binnen", "0": "In het midden" } } },
  readouts: { p: "Zuiger", s: "Stip opzij" },
  closed: "Cilinder",
  how: [
    "De plaat op de as draagt het kleine tandwiel in een cirkel rond. Zijn tanden rollen over de tanden van de vaste ring. Terwijl het de ene kant op wordt rondgedragen, laat het rollen het de andere kant op draaien, even snel.",
    "De ring is precies twee keer zo breed als het kleine tandwiel. Daardoor gaat een punt op de rand van het kleine tandwiel niet in een lus rond. Het schuift op en neer langs een rechte lijn door het midden van de ring. De zuigerstang zit met een pen aan dat punt vast, dus hij beweegt recht op en neer. Niets duwt hem opzij, dus hij heeft geen geleider nodig.",
    "Probeer de rode stip op de rand, dan halverwege naar binnen, dan in het midden. Alleen een punt op de rand tekent een rechte lijn. De andere tekenen een ovaal of een cirkel. Kies Dicht om de cilinder te zien zoals hij van buiten eruitziet."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De cilinder, zijn deksel, de basis, het lager achter het vliegwiel, de arm die de pen op het kleine tandwiel draagt, het aantal tanden en alle maten zijn verzonnen. De cilinder is doorzichtig getekend, zodat de zuiger te zien is. De rode stip en zijn lijn zijn toegevoegd om het pad te laten zien.",
  text: "Een zuigerstanggeleider. De zuigerstang A is verbonden met een krukpen die aan een tandwiel B zit, dat draait op een krukpen, gedragen door een plaat C, die vast op de as zit. Het wiel B loopt rond in een stilstaand tandwiel D met binnentanden, met tweemaal de diameter van B, en zo wordt beweging aan de krukpen gegeven en wordt de zuigerstang rechtop gehouden."
});
