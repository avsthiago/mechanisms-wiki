M507.tr(418, {
  title: "Klepbeweging van Buchanan en Righter",
  lede: "Een stoomklep schuift heen en weer op een vlakke zitting. Stoom duwt hem hard omlaag, dus hij schuurt en slijt. Hier houden een stang en een rolletje dat in hangende bogen loopt de klep omhoog, zodat hij de zitting net aanraakt.",
  alt: "In een opengesneden stoomkast zit een schuifklep op zijn zitting. Een stang rijst van de klep op naar een pen in een verticale sleuf bij de bovenkant. Halverwege loopt een rolletje op de stang in gebogen sleuven in twee platen die aan een schroef in het deksel van de kast hangen.",
  parts: {
    valve: { name: "Klep", note: "Schuift links en rechts over de vlakke zitting om de stoompoorten te openen en te sluiten. Stoom erboven duwt hem omlaag." },
    stem: { name: "Klepsteel", note: "Beweegt de klep heen en weer. In een machine wordt hij bediend door een nok op de machine-as, niet getoond." },
    rod: { name: "Stang en rolletje", note: "Onderaan vastgepind aan de klep. Zijn bovenste pen schuift in een rechtopstaande sleuf. Kijk hoe de rode rolletjes langs de gebogen sleuven lopen." },
    arcs: { name: "Hangende bogen", note: "Twee platen met gebogen sleuven, hangend aan een schroef in het deksel. Door de schroef te draaien gaan ze omhoog of omlaag." }
  },
  controls: { h: { label: "Hoogte van de bogen", presets: { "-5": "Te laag", "0": "Net aanrakend", "8": "Te hoog" } } },
  closed: "Stoomkast",
  readouts: { x: "Klep", gap: "Ruimte onder de klep", seat: "Drukt op de zitting" },
  keep: ["Hard"],
  values: { "Not at all": "Helemaal niet", "Lightly": "Licht" },
  how: [
    "Kijk hoe de klep links en rechts schuift. De stang helt de ene kant op, dan de andere. Zijn bovenste pen beweegt op en neer in de rechtopstaande sleuf, en de rode rolletjes lopen langs de gebogen sleuven in de hangende platen.",
    "Stoom vult de kast en duwt de klep omlaag op zijn zitting. Zonder hulp laat die duw de klep hard schuren. Hier hangt de klep aan de stang, en de stang hangt aan de rolletjes die in de gebogen sleuven rusten. De bocht is precies het pad van de rolletjes, dus de klep blijft over de hele weg even hoog.",
    "De schroef bepaalt hoe hoog de bogen hangen. Te laag, en de rolletjes zweven los, dus de stoom drukt de klep hard aan. Te hoog, en de klep komt van de zitting en stoom lekt eronder door. Probeer alle drie en kijk naar de rolletjes en de ruimte. Kies Gesloten om de stoomkast van buiten te zien."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown zegt niet wat de klep beweegt. Hier doet een steel door de zijkant van de kast dat. De kast is opengesneden om de binnenkant te tonen. Hoe de bogen aan de schroef hangen, de geleider voor de bovenste pen en alle maten zijn verzonnen.",
  text: "Buchanan & Righters octrooi-schuifklepbeweging. De klep, A, is bevestigd aan het onderste uiteinde van de stang, B, en kan vrij horizontaal over de klepzitting schuiven. Het bovenste uiteinde van de stang, B, is bevestigd aan een pen die in verticale sleuven schuift, en een rolletje, C, dat aan de genoemde stang is bevestigd, schuift in twee opgehangen en verticaal verstelbare bogen, D. Deze opstelling is bedoeld om te voorkomen dat de klep door de stoomdruk met te grote kracht tegen zijn zitting wordt gedrukt, en om hem van wrijving te ontlasten."
});
