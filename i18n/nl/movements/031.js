M507.tr(31, {
  title: "Worm en wormwiel",
  lede: "Een schroef op een liggende as draait een getand wiel net onder zich. Bij elke draai van de schroef schuift het wiel maar één tand op. Zo wordt een snelle as een heel langzame en sterke as, haaks op de eerste.",
  alt: "Een groot, rechtopstaand tandwiel, van voren gezien. Erboven ligt een korte schroef op een liggende as, met de schroefdraad in een opening tussen de bovenste tanden. Een kruk draait de schroef, en één tand van het wiel is rood.",
  parts: {
    worm: { name: "Worm", note: "Een korte schroef, vastgezet op de liggende as. Ze heet ook een schroef zonder einde. Kijk naar de rode streep op de as om de omwentelingen te tellen." },
    wheel: { name: "Wormwiel", note: "Een tandwiel, wormwiel genoemd, waarvan de bovenste tanden in de schroefdraad van de worm zitten. Kijk naar de rode tand die langzaam rondkruipt, één tand per omwenteling van de worm." },
    crank: { name: "Kruk", note: "De handgreep die de worm draait. In een echte machine zou een motor dat doen." }
  },
  controls: { starts: { label: "Worm", options: { 1: "Eén gang", 2: "Twee gangen" } } },
  readouts: { in: "Worm", out: "Wiel" },
  how: [
    "Draai aan de kruk en de schroef, een worm genoemd, draait rond op zijn as. De schroefdraad lijkt zijwaarts langs de as te schuiven. De draad zit in een opening tussen twee tanden van het wiel, dus duwt hij een tand verder.",
    "Bij één draai van de worm schuift de draad op over de afstand van de ene draad tot de volgende. Die afstand is gelijk aan de afstand van de ene tand tot de volgende. Dus één draai verplaatst het wiel één tand. Het wiel kan de worm niet terugdraaien, want duwen op een tand klemt hem alleen vast tegen de draad.",
    "Sommige wormen hebben twee schroefdraden naast elkaar. Dan verplaatst elke draai het wiel twee tanden, en gaat het dus twee keer zo snel. Probeer Eén gang, dan Twee gangen en kijk naar de rode tand."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De kruk, de plaat en de lagers die de assen vasthouden, de maten en het aantal tanden zijn verzonnen. Het wiel heeft gewone rechte tanden, zoals getekend. Een echt wormwiel heeft schuine, holle tanden, zodat de draad over de hele tand drukt. De worm met twee gangen is toegevoegd om te vergelijken.",
  values: {},
  text: "Worm of schroef zonder einde en een wormwiel. Dit heeft hetzelfde resultaat als 29; en omdat het gemakkelijker te maken is, wordt het vaker gebruikt."
});
