M507.tr(277, {
  title: "Palrad van een revolvertrommel",
  lede: "Als je de haan van deze revolver terugtrekt, draait ook de trommel. Een klein vingertje aan de haan, een pal genoemd, duwt tegen een palrad op de achterkant van de trommel. Elke keer dat de haan wordt teruggetrokken, draait de volgende kamer naar boven, klaar om te vuren.",
  alt: "Links de achterkant van een grote ronde trommel van opzij, met een ring zaagtanden op het achtervlak. Rechts een haan die om een pen draait. Een dun vingertje hangt aan een pen laag op de haan en reikt omhoog naar de tanden. Een dunne veer vanaf een vast blok erboven drukt het vingertje tegen de tanden.",
  parts: {
    hammer: { name: "Haan", note: "Hij zwaait terug om zijn pen als je hem met je duim terugtrekt. Het kleine donkere gaatje laat zien dat hij draait." },
    hand: { name: "Pal", note: "Een dun vingertje dat duwt, een pal genoemd, op een pen laag op de haan. Als de haan teruggaat, stijgt het en duwt het tegen een tand. Kijk naar de punt." },
    spring: { name: "Veer", note: "Een dunne bladveer die bovenaan vastzit. Ze houdt het vingertje tegen de tanden gedrukt." },
    ratchet: { name: "Palrad", note: "Zes zaagtanden op de achterkant van de trommel, een voor elke kamer. Elke tand heeft een steile kant waar het vingertje tegen duwt." },
    cyl: { name: "Trommel", note: "Ze bevat zes schoten. Het rode kameruiteinde laat zien hoe ver ze is gedraaid." }
  },
  controls: { cock: { label: "Haan teruggetrokken", presets: { "0": "Omlaag", "50": "Half", "100": "Helemaal" } } },
  readouts: { ch: "Bovenste kamer", turn: "Gedraaid" },
  speed: { label: "Schoten per minuut", unit: "" },
  how: [
    "Trek de haan terug en hij zwaait om zijn pen. Laag op de haan zit een pen met een dun vingertje. Als de haan terugzwaait, gaat die pen omhoog en het vingertje stijgt mee.",
    "Een veer drukt de punt van het vingertje tegen de zaagtanden op de achterkant van de trommel. Bij het omhoog gaan raakt de punt de steile kant van een tand en duwt hem, zodat de trommel een zesde omwenteling draait. Als de haan valt, glijdt het vingertje terug over de hellende kant van de volgende tand en valt erachter, klaar voor het volgende schot.",
    "Zet het model op pauze en beweeg de haanschuif langzaam van omlaag naar helemaal terug. Kijk hoe het vingertje de tand optilt. Beweeg hem dan terug naar omlaag en kijk hoe het vingertje over een tand glijdt terwijl de trommel stilstaat."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De framplaat, de voet, het blok dat de veer vasthoudt en het voorlager van de trommel zijn verzonnen. De vorm van de haan is overgetrokken van de tekening. In een echte revolver vergrendelt een stop de trommel na elke draai en slingert een hoofdveer de haan naar voren. Beide zijn weggelaten en hier blijft de trommel staan waar het vingertje hem loslaat. Het uiteinde van de veer zit hier vast op een plek van het vingertje. In een echt wapen glijdt het een beetje langs het vingertje. De trekker en de schakel onderaan de haan zijn ook weggelaten.",
  values: {},
  text: "Kolonel Colt's uitvinding om de beweging van de trommel van een draaiend vuurwapen te verkrijgen door het spannen van de haan. Als de haan wordt teruggetrokken om te spannen, werkt de hond a, die aan de nootschijf zit, op het palrad b op de achterkant van de trommel. De hond wordt door een veer c tegen het palrad gehouden."
});
