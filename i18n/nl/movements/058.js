M507.tr(58, {
  title: "Drie snelheden door tandwielen",
  lede: "Eén riem van een trommel kan een as met drie verschillende snelheden laten draaien, of helemaal niet. Je schuift de riem alleen zijwaarts op een andere katrol. De trommel erboven blijft de hele tijd even snel draaien.",
  alt: "Een brede trommel bovenaan drijft een riem aan naar vier smalle katrollen naast elkaar. Drie ervan zitten op assen die in elkaar passen. Elk van die assen draagt een tandwiel van een andere grootte. De drie tandwielen grijpen in drie tandwielen op een lagere as. Een vork houdt de riem vast.",
  parts: {
    drive: { name: "Trommel", note: "Een brede trommel op de bovenste as, gedraaid door een motor. Ze is breed genoeg voor de riem in elke stand." },
    slow: { name: "Hoofdas", note: "De dunne as in het midden van de andere. Zijn katrol zit naast de losse en het kleinste tandwiel zit aan zijn verre uiteinde." },
    mid: { name: "Binnenbuis", note: "Een buis die op de hoofdas draait. Ze draagt de tweede katrol en een middelgroot tandwiel." },
    fast: { name: "Buitenbuis", note: "Een kortere buis die op de binnenbuis draait. Ze draagt de eindkatrol en het grootste tandwiel, naast de katrollen." },
    out: { name: "Onderste as", note: "Draagt drie tandwielen die in de drie bovenste tandwielen grijpen. Zijn snelheid hangt af van op welke katrol de riem ligt." },
    belt: { name: "Riem, vork en losse katrol", note: "De vork schuift de riem van katrol naar katrol. De losse katrol zit niet vast aan zijn as. Met de riem erop draait ze alleen." }
  },
  controls: { band: { label: "Riem op", options: { loose: "Los", slow: "Langzaam", mid: "Midden", fast: "Snel" } } },
  readouts: { d: "Trommel", l: "Onderste as" },
  how: [
    "De riem loopt van de trommel naar beneden naar een van vier katrollen. Alleen de katrol onder de riem wordt rondgetrokken. De vork schuift de riem van de ene katrol naar de volgende terwijl de trommel blijft draaien.",
    "Drie van de katrollen zitten op assen die in elkaar passen, dus elk kan op zichzelf draaien. Elk van die assen heeft aan het andere uiteinde een tandwiel van een andere grootte. Een klein tandwiel draait een groot onderste tandwiel langzaam. Een groot tandwiel draait een klein onderste tandwiel snel.",
    "Alle drie de paren tandwielen grijpen altijd in elkaar. Dus als een paar de onderste as aandrijft, draait de onderste as ook de andere twee bovenste assen, elk met zijn eigen snelheid. Probeer Langzaam, dan Midden, dan Snel, en kijk naar de onderste as. Een minteken betekent dat hij de andere kant op draait dan de trommel."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening en beschrijving. De maten, het aantal tanden, de lagers en het frame zijn verzonnen. Brown toont niet hoe de riem wordt verplaatst, dus de schuivende vork is toegevoegd. Hij zegt niet waarop de losse katrol draait; hier draait ze vrij op het uiteinde van de hoofdas.",
  values: {},
  text: "Om drie verschillende snelheden door tandwielen over te brengen. Het onderste deel van de riem is getoond op een losse katrol. De volgende katrol zit vast op de hoofdas, aan het andere uiteinde waarvan een klein recht tandwiel zit. De volgende katrol zit vast op een holle as die op de hoofdas loopt, en daaraan is een tweede recht tandwiel bevestigd, groter dan het eerste. De vierde en laatste katrol links zit vast op een andere holle as die los op de laatstgenoemde loopt, aan het andere uiteinde waarvan het nog grotere rechte tandwiel zit dat het dichtst bij de katrol ligt. Doordat de riem van de ene katrol naar de andere wordt gebracht, brengt hij drie verschillende snelheden over op de as eronder."
});
