M507.tr(9, {
  title: "Kegelkatrollen",
  lede: "Twee kegels wijzen tegengesteld en zijn verbonden door één riem. Schuif je de riem langs de kegels, dan verandert de snelheid van de onderste kegel stukje bij beetje, zonder sprongen. Katoenspinmachines gebruiken dit om soepel sneller of langzamer te gaan.",
  alt: "Twee lange kegels op liggende assen, de ene boven de andere, die tegengesteld wijzen. Een gekruiste platte riem verbindt ze en kan over hun lengte schuiven.",
  parts: {
    drive: { name: "Bovenste kegel", note: "Gedraaid door een machine met vaste snelheid. Ze trekt de riem mee. Kijk naar haar donkere streep." },
    driven: { name: "Onderste kegel", note: "Ze wijst de andere kant op. Haar snelheid hangt af van waar de riem langs haar ligt." },
    belt: { name: "Riem", note: "Eén platte lus van leer, tussen de kegels gekruist. Hij kan langs ze schuiven maar verandert nooit van lengte. Kijk naar het rode merkteken dat rondgaat." }
  },
  controls: { pos: { label: "Stand van de riem", presets: { "0": "Langzaam", "50": "Midden", "100": "Snel" } } },
  readouts: { in: "Boven", out: "Onder" },
  how: [
    "De bovenste kegel draait met vaste snelheid en trekt de riem mee. De riem is gekruist, dus hij laat de onderste kegel de andere kant op draaien. Waar de bovenste kegel dik is, is de onderste dun.",
    "Bij elke draai van een kegel gaat de riem één keer rond die kegel. Bij Snel ligt de riem waar de bovenste kegel dik is en de onderste dun. Dan draait de onderste kegel sneller dan de bovenste.",
    "Eén riem moet op elke plek langs de kegels passen. Een gekruiste riem blijft even lang als de twee middellijnen samen steeds hetzelfde zijn. Rechte kegels doen precies dat. Probeer Langzaam, sleep dan langzaam naar Snel, en kijk hoe de onderste snelheid stijgt terwijl de riem strak blijft."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening en beschrijving. De groottes en het frame zijn verzonnen, en de bovenste kegel is als aandrijver genomen. Brown's tekening toont de riem van de zijkant, dus je kunt niet zien of hij gekruist is. Hier is hij gekruist, want dan houden rechte kegels de riem precies even lang. Met een open riem zou hij bij rechte kegels in het midden een beetje los zitten. Echte kegelaandrijvingen hebben een vork om de riem te verschuiven; die is weggelaten.",
  text: "Kegelkatrollen voor hetzelfde doel als 8. Deze beweging wordt gebruikt in katoenmachines, en in alle machines die met geleidelijk toe- of afnemende snelheid moeten lopen."
});
