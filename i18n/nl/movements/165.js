M507.tr(165, {
  title: "Golfwiel en stang",
  lede: "Een wiel met een golvende onderrand draait op een opstaande as. Een kleine rol rijdt onder die rand en tilt en laat een opstaande staaf zakken. Een draaiende beweging wordt zo een rechte beweging op en neer, en een gelede stang volgt mee.",
  alt: "Een breed trommelvormig wiel hangt aan een opstaande as, de onderrand in ronde golven gesneden. Een kleine rol rust onder de rand, met een opstaande staaf eronder. Een stang in twee gelede delen loopt van de rol naar een paal links.",
  parts: {
    wheel: { name: "Golfwiel", note: "Een trommel op een opstaande as. De onderrand is in golven gesneden, dus hij ligt op sommige plekken lager en op andere hoger." },
    bar: { name: "Rol en staaf", note: "De rol wordt door een veer tegen de golvende rand gedrukt. De opstaande staaf eronder schuift in een geleider, dus hij kan alleen op en neer." },
    rod: { name: "Gelede stang", note: "Twee schakels die in het midden aan elkaar zitten. Het ene uiteinde zit vast aan de paal, het andere is met een pen aan de rol bevestigd. Hij zwaait mee als de staaf beweegt." },
    mark: { name: "Merkring", note: "Een ring op de staaf. Kijk ernaar: hij gaat een keer omlaag en omhoog voor elke golf die langs de rol komt." }
  },
  controls: { waves: { label: "Golven op het wiel", options: { 4: "Weinig", 8: "Zoals getekend", 12: "Veel" } } },
  readouts: { trav: "Weg van de staaf", vel: "Snelheid van de staaf" },
  how: [
    "Het wiel draait en de rol blijft op een plek onder de rand. Waar de rand laag duikt, duwt hij de rol omlaag en gaat de staaf mee omlaag. Waar de rand hoog is, duwt de veer de rol weer omhoog tegen de rand.",
    "De staaf kan alleen op en neer schuiven in zijn geleider, dus de rol gaat recht op en neer. De gelede stang zit met een pen aan de rol. Hij vouwt zich in het middelste gewricht een beetje dicht en open en zwaait om de paal. Hij beweegt de staaf niet. Hij volgt hem alleen.",
    "Tel de dalen die in een omwenteling langs de rol komen: zo vaak gaat de staaf omlaag en omhoog. Probeer weinig, zoals getekend en veel, en kijk naar de snelheid van de staaf."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De afmetingen, de vorm van de golven, de veer die de rol omhoog houdt, de geleider, het lager bovenaan de as, de paal, de achterplaat en de basis zijn verzonnen. Brown zegt niet wat de rol omhoog duwt, dus er is een veer toegevoegd. De hoogte van de staaf is precies berekend uit waar de ronde rol de golvende rand raakt. De keuzes weinig en veel zijn toegevoegd om te vergelijken.",
  values: {},
  text: "Cirkelvormige beweging wordt rechtlijnige beweging. Het golfwiel of de nok op de opstaande as geeft een rechtlijnige beweging aan de opstaande staaf via de slingerende stang."
});
