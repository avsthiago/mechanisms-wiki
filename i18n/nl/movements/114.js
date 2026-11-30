M507.tr(114, {
  title: "Rondsel met deels tanden en twee tandheugels",
  lede: "Een klein tandwiel, een rondsel genoemd, met tanden op slechts een deel van zijn rand draait rond en rond. Het duwt een frame de ene kant op, rust even, en duwt het dan de andere kant terug. Een gelijkmatige draaiing wordt duwen, rusten, trekken, rusten.",
  alt: "Een ovaal ringvormig frame met ronde uiteinden, met een rij tandwieltanden langs de rechte binnenkant van de bovenkant en een andere langs de onderkant. Daarbinnen draait een klein tandwiel met tanden op slechts een deel van zijn rand. Aan elk uiteinde van het frame steekt een staaf uit die door een paal glijdt.",
  parts: {
    gear: { name: "Rondsel met deels tanden", note: "Een klein tandwiel met tanden op slechts een deel van zijn rand. Het draait de hele tijd. Kijk naar de rode streep om de omwentelingen te tellen." },
    frame: { name: "Frame met tandheugels", note: "Een frame met een rij tanden langs de binnenkant van de bovenrand en een andere langs de onderrand. Elke rij heet een tandheugel." },
    rod: { name: "Eindstaven", note: "Twee staven vast aan de uiteinden van het frame. Ze glijden door de palen en houden het frame in een rechte lijn." }
  },
  controls: { k: { label: "Tanden op het rondsel", options: { "5": "5 tanden", "6": "6 tanden", "7": "7 tanden" } } },
  readouts: { turns: "Rondsel", pos: "Frame" },
  how: [
    "Het rondsel draait de hele tijd met de klok mee. Eerst raken zijn tanden de bovenste rij. De bovenkant van een wiel dat met de klok mee draait beweegt naar rechts, dus het frame wordt naar rechts geduwd.",
    "Dan verlaat de laatste tand de bovenste rij en staat het frame stil. Het gladde deel van de rand gaat voorbij zonder iets te raken. Een halve omwenteling later raakt de eerste tand de onderste rij. De onderkant van het wiel beweegt naar links, dus het frame wordt terug naar links geduwd. Dan rust het weer.",
    "Elke tand op het rondsel verplaatst het frame één tand verder. Probeer 5 tanden, dan 7, en kijk hoe ver het frame reist."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De tanden beslaan minder dan de helft van de rand van het rondsel, zodat de ene rij loslaat voordat de andere rij wordt bereikt. Anders zou het frame vastlopen. De palen, het voetstuk, de plaat erachter, de eindstaven, de afmetingen en het aantal tanden zijn verzonnen. De keuze van 5, 6 of 7 tanden is toegevoegd om te vergelijken.",
  values: { " turns": " omwentelingen" },
  text: "Gelijkmatige cirkelvormige beweging wordt heen-en-weergaande rechtlijnige beweging door middel van een rondsel met deels tanden, dat afwisselend de bovenste en de onderste tandheugel aandrijft."
});
