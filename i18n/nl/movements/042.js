M507.tr(42, {
  title: "Schuine tandwielen op kruisende assen",
  lede: "Twee tandwielen geven draaiing door tussen assen die elkaar onder een hoek kruisen, de een boven de ander. Het bovenste wiel heeft schuine tanden. De schuinte zorgt dat zijn tanden op één lijn komen met de tanden van het wiel eronder, ook al wijzen de twee assen verschillende kanten op.",
  alt: "Een tandwiel met schuine tanden op een liggende as, van opzij gezien, ligt boven op een tandwiel met rechte tanden. De as van het onderste wiel ligt ook plat maar wijst schuin weg, dus je ziet meer van de zijkant. Elke as wordt vastgehouden tussen twee palen. Eén tand van het bovenste wiel is rood.",
  parts: {
    drive: { name: "Aandrijvend tandwiel", note: "Het bovenste wiel. Zijn tanden zijn schuin gesneden, als een stuk schroefdraad." },
    driven: { name: "Aangedreven tandwiel", note: "Het onderste wiel, op een as die een andere kant op wijst. Zijn tanden liggen op één lijn met de schuine tanden waar de twee elkaar ontmoeten." },
    tooth: { name: "Gemarkeerde tand", note: "Eén schuine tand is rood geverfd. Kijk hoe hij naar beneden komt en over de onderste tanden schuift." }
  },
  controls: { angle: { label: "Assen kruisen onder", options: { half: "Een halve rechte hoek", right: "Een rechte hoek" } } },
  readouts: { in: "Aandrijving", out: "Aangedreven" },
  how: [
    "Het bovenste wiel draait op een liggende as. Zijn tanden zijn schuin gesneden. Het wiel eronder zit op een as die een andere kant op wijst. Waar de twee elkaar ontmoeten, liggen de schuine tanden op één lijn met de onderste tanden, dus ze passen in elkaar.",
    "Als het bovenste wiel draait, duwt elke schuine tand een onderste tand voort en schuift tegelijk over hem heen. De twee raken elkaar maar op een klein plekje, dus deze aandrijving is geschikt voor lichte lasten. De regel is simpel. De schuinte van de bovenste tanden plus de schuinte van de onderste tanden is gelijk aan de hoek tussen de assen.",
    "Bij assen onder een halve rechte hoek zijn de onderste tanden recht, dus de bovenste schuinte doet alles. Probeer Een rechte hoek. Nu heeft ook het onderste wiel schuine tanden, en de twee schuinten tellen op tot een rechte hoek."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening, die een tandwiel met schuine tanden boven een tandwiel met rechte tanden op een scheve as toont. De palen, de voet, de maten, de hoeken en het aantal tanden zijn verzonnen. Het paar onder een rechte hoek is toegevoegd om te laten zien hoe de schuinten optellen.",
  values: {},
  text: "Verschillende soorten tandwielen om draaibeweging over te brengen van de ene as op een andere, die er schuin op staat."
});
