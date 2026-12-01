M507.tr(237, {
  title: "Kroonpalrad en pal",
  lede: "Een wiel op een rechtopstaande as heeft hellende tanden die als een kroon rechtop langs de rand staan. Een arm erboven zwaait heen en weer en draagt een pal die op de tanden hangt. Elke zwaai de ene kant op duwt het wiel een paar tanden rond, en de zwaai terug laat de pal erover glijden.",
  alt: "Een brede ronde trommel op een rechtopstaande as, van boven en voren gezien. Hellende tanden staan rechtop langs de rand. Een dunne arm ligt over de bovenkant, draaiend op het bovenste uiteinde van de as. Vlak bij de rand hangt een klein plaatje aan de arm dat tussen twee tanden rust.",
  parts: {
    wheel: { name: "Kroonwiel", note: "Een trommel met hellende tanden die rechtop langs de rand staan. Hij draait op zijn rechtopstaande as. Kijk naar de rode streep op de bovenkant." },
    arm: { name: "Zwaaiende arm", note: "Een dunne staaf die draait op de top van de as. Hij zwaait heen en weer en draagt de pal." },
    pawl: { name: "Pal", note: "Een klein plaatje dat aan de arm hangt. Het duwt een tand de ene kant op en tilt over de tanden de andere kant op. Kijk ernaar." },
    shaft: { name: "As", note: "De rechtopstaande as waaraan het wiel vastzit. Hij staat onderaan in een vast lager." }
  },
  controls: { swing: { label: "Zwaai van de arm", unit: "°", presets: { 10: "Piepklein", 30: "Middel", 50: "Wijd" } } },
  speed: { label: "Zwaaien", unit: " per min" },
  readouts: { arm: "Arm", wheel: "Wiel", teeth: "Verder gegaan" },
  how: [
    "De arm ligt over de bovenkant van het wiel en zwaait heen en weer om de as. Een klein plaatje, een pal, hangt eraan en rust in de opening tussen twee tanden.",
    "Als de arm de ene kant op zwaait, duwt de pal op de steile kant van een tand en neemt het wiel mee. Als hij terugzwaait, raakt de pal de helling van de volgende tand. Hij rijdt omhoog, glijdt over de top en valt in de volgende opening. Het wiel blijft waar het is. Zo draait het wiel altijd maar één kant op.",
    "Probeer de piepkleine zwaai. De pal stijgt en daalt in dezelfde opening en het wiel beweegt niet. Probeer dan Middel en Wijd, en tel hoeveel tanden het wiel bij elke zwaai verder gaat."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown toont de pal als een gebogen plaatje dat aan de arm vastzit. Hier is het een plat plaatje dat aan de arm scharniert, zodat het over de tanden kan tillen. Zijn eigen gewicht houdt het omlaag. De trommel, het lager, de voet, de maten en het aantal tanden zijn verzonnen. Een beetje wrijving in het lager houdt het wiel tegen terugglippen.",
  values: { " tooth": " tand", " teeth": " tanden" },
  text: "Een heen en weer gaande draaiende beweging van de bovenste arm laat de daaraan bevestigde pal een onderbroken draaiende beweging van het kroonpalrad of lompenwiel veroorzaken."
});
