M507.tr(431, {
  title: "Onderslagrad",
  lede: "Een beek stroomt onder het wiel door en duwt tegen de platte planken onderaan. Het wiel draait met de beek mee. Er is geen heuvel nodig, alleen een rivier die blijft stromen.",
  alt: "Waterrad met platte planken langs de rand, in een snelle beek. Links houdt een sluis een diepe plas tegen en laat water eronderdoor naar het wiel stromen.",
  parts: {
    float: { name: "Schoepen", note: "Platte planken die uit de rand steken. De beek duwt tegen die onderaan." },
    frame: { name: "Rand, spaken en as", note: "Twee ringen en spaken houden de schoepen vast. De as voert de draaiing af naar een machine." },
    gate: { name: "Sluisdeur", note: "Een plank die op en neer schuift. Als je hem optilt, stroomt er meer water onderdoor. Hij wordt gedraaid met de handvatten bovenop." },
    mark: { name: "Rood merkteken", note: "Kijk ernaar om één schoep rond te volgen." }
  },
  controls: { flow: { label: "Waterstroom", options: { low: "Laag", high: "Hoog" } } },
  readouts: { rpm: "Wiel", gate: "Sluis" },
  how: [
    "Links wordt een diepe plas tegengehouden door een sluisdeur. Water perst zich onder de deur door en stroomt snel de beek in. De schoepen onderaan het wiel steken erin.",
    "De beek duwt elke schoep mee terwijl hij langskomt. Zo wordt het hele wiel rondgeduwd. Het wiel draait langzamer dan het water, omdat het een deel van de duw voor zichzelf houdt.",
    "Probeer Lage stroom, dan Hoge stroom. Kijk hoe de sluis omhoog gaat en het wiel sneller draait."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Het stenen bed, de achterwand die de as draagt, het sluisframe en het water zijn verzonnen. De wielsnelheid is gekozen om er goed uit te zien: het gaat met ongeveer de helft van de snelheid van de beek en de sluis en de handvatten bewegen samen.",
  text: "Onderslagrad."
});
