M507.tr(10, {
  title: "Gebogen kegelkatrollen",
  lede: "Twee gebogen kegels wijzen tegengesteld en zijn verbonden door één riem. De bovenste is hol, de onderste bolt naar buiten. Schuif je de riem langs de kegels, dan verandert de onderste snelheid soepel, en de riem blijft overal even strak.",
  alt: "Twee lange gebogen kegels op liggende assen, de ene boven de andere, die tegengesteld wijzen. De bovenste heeft holle zijkanten, de onderste bolle zijkanten. Een open platte riem verbindt ze en kan over hun lengte schuiven.",
  parts: {
    drive: { name: "Bovenste kegel", note: "Haar zijkanten zijn naar binnen gebogen. Een machine draait haar met vaste snelheid, en zij trekt de riem mee. Kijk naar haar donkere streep." },
    driven: { name: "Onderste kegel", note: "Haar zijkanten bollen naar buiten. Haar snelheid hangt af van waar de riem langs haar ligt." },
    belt: { name: "Riem", note: "Eén platte lus van leer, niet gekruist. Hij kan langs de kegels schuiven maar verandert nooit van lengte. Kijk naar het rode merkteken dat rondgaat." }
  },
  controls: { pos: { label: "Stand van de riem", presets: { "0": "Langzaam", "50": "Midden", "100": "Snel" } } },
  readouts: { in: "Boven", out: "Onder" },
  how: [
    "De bovenste kegel draait met vaste snelheid en trekt de riem mee. De riem laat de onderste kegel dezelfde kant op draaien. Waar de bovenste kegel dik is, is de onderste dun.",
    "Bij elke draai van een kegel gaat de riem één keer rond die kegel. Bij Snel ligt de riem waar de bovenste kegel dik is en de onderste dun, dus de onderste kegel draait sneller. Bij Langzaam draait hij langzamer.",
    "Een riem die niet gekruist is, heeft wat extra lengte nodig tussen een grote en een kleine katrol. De twee middellijnen kunnen dus niet overal samen hetzelfde zijn. In het midden, waar de kegels bijna even groot zijn, moeten ze iets dikker zijn. Daarom zijn de zijkanten gebogen. Probeer Langzaam, Midden en Snel. De riem blijft op elke plek even strak."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening en beschrijving. De groottes en het frame zijn verzonnen, en de bovenste kegel is als aandrijver genomen. Brown geeft de bochten niet. Hier is de bovenste bocht gekozen zodat hij op zijn tekening lijkt. De onderste bocht is daarna berekend uit de exacte lengte van een open riem, zodat de riem overal even lang is. Zijn bolling volgt uit die som, niet uit het overtrekken van de tekening. Echte kegelaandrijvingen hebben een vork om de riem te verschuiven; die is weggelaten.",
  text: "Is een wijziging van 9, waarbij de katrollen een andere vorm hebben."
});
