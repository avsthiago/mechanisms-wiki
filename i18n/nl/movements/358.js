M507.tr(358, {
  title: "Wagen aangedreven door een kegeltrommel",
  lede: "Een kruk draait een kegel met een spiraalvormige groef, een kegeltrommel genoemd. Een band die in de groef is gewonden trekt een wagen langs een spoor. Waar de kegel breed is beweegt de wagen snel en waar hij dun is kruipt de wagen, hoewel de kruk gelijkmatig draait.",
  alt: "Een kruk draait een horizontale as in twee lagers, met een kegel aan het uiteinde. Een band die in de spiraalgroef van de kegel is gewonden loopt terug naar een arm op een kleine wagen met vier wielen op twee rails. Aan het verre einde van de rails houdt een trommel op een staande pen een koord vast dat aan de achterkant van de wagen is vastgemaakt.",
  parts: {
    crank: { name: "Kruk en as", note: "Met de hand gedraaid met een gelijkmatige snelheid. De kegel zit vast aan het uiteinde van de as." },
    fusee: { name: "Kegeltrommel", note: "Een kegel met één spiraalgroef eromheen, breed aan het krukeinde en dun aan de punt." },
    band: { name: "Band", note: "Vastgemaakt aan het brede uiteinde van de kegeltrommel en langs de groef gewonden. Het andere uiteinde is aan de arm van de wagen vastgemaakt." },
    carriage: { name: "Wagen", note: "Loopt op twee rails. De band trekt hem naar de kegeltrommel toe. Kijk hoe zijn snelheid verandert." },
    drum: { name: "Veertrommel", note: "Een trommel met een veer erin. Zijn koord trekt de wagen terug zodra de band wordt uitgelaten." }
  },
  controls: { body: { label: "De band windt op", options: { fusee: "Kegeltrommel", drum: "Gewone trommel" } } },
  readouts: { v: "Wagen", r: "Straal van de band" },
  how: [
    "De kruk draait met een gelijkmatige snelheid. Elke omwenteling windt één lus band op de kegeltrommel en trekt de wagen dichterbij. De band klimt in de groef terwijl hij windt, van het brede uiteinde naar de dunne punt.",
    "Eén omwenteling haalt net zoveel band binnen als de afstand rond de groef op die plek. Rond het brede uiteinde is dat ver, dus de wagen beweegt snel. Rond de dunne punt is het kort, dus de wagen beweegt langzaam. De snelheid van de wagen volgt de grootte van de kegel waar de band zit. Als de band weer wordt uitgelaten, trekt de veertrommel de wagen terug.",
    "Kijk hoe de twee aanwijzingen samen stijgen en dalen. Probeer dan Gewone trommel. Nu windt de band altijd op dezelfde grootte, dus de wagen beweegt met bijna één gelijkmatige snelheid."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown toont niet wat de wagen terugbrengt, dus de veertrommel en zijn koord zijn toegevoegd. De rails, de arm op de wagen, de afmetingen en het aantal windingen in de groef zijn verzonnen. Brown's wagen heeft één wiel op elke as. Deze heeft er twee, zodat hij op twee rails kan staan. De gewone trommel is een extra ter vergelijking.",
  text: "Verplaatsing van een wagen, variabel gemaakt door een kegeltrommel naargelang de verandering in diameter waar de band werkt."
});
