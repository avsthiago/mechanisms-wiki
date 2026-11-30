M507.tr(109, {
  title: "Schroefdraad snijden met een leischroef",
  lede: "Een lange leischroef trekt een klein karretje gelijkmatig langs het frame. Het karretje draagt een beitel die een schroefdraad in een staaf krast die ernaast draait. De tandwielen onderaan bepalen hoe dicht de nieuwe windingen bij elkaar liggen.",
  alt: "Twee rechtopstaande schroeven tussen een bovenbalk en een brede voet. De linker is een dikke leischroef met een klein blok erop. Een arm van het blok draagt een rode beitel naar de rechter staaf, die boven de beitel een donkere spiraalvormige draad heeft. Tandwielen onderaan verbinden de twee.",
  parts: {
    guide: { name: "Leischroef", note: "Een lange dikke schroef. Hij laat het tandwiel aan zijn voet draaien en trekt het karretje mee terwijl hij draait." },
    blank: { name: "Te snijden staaf", note: "Een gladde staaf, gedraaid door het tweede tandwiel. De donkere spiraal erop is de draad die de beitel tot nu toe heeft gemaakt." },
    carriage: { name: "Karretje", note: "Een blok met een tand die in de leischroef past. Het kan niet draaien, dus het glijdt mee terwijl de schroef draait. Zijn arm draagt de beitel naar de staaf." },
    cutter: { name: "Beitel", note: "Een scherp gereedschap tegen de staaf gehouden. Kijk ernaar: hij beweegt met gelijkmatige snelheid voort en tekent de draad achter zich." }
  },
  controls: { wheels: { label: "Wisseltandwielen", options: { fine: "Klein tandwiel op de staaf", same: "Even groot", coarse: "Groot tandwiel op de staaf" } } },
  readouts: { turns: "Staaf", pitch: "Schroefdraad" },
  speed: { label: "Leischroef", unit: "tpm" },
  how: [
    "De leischroef draait en een tand op het karretje zit in zijn draad. Het karretje kan niet draaien, dus het wordt langs de schroef getrokken. Zijn arm brengt de beitel met gelijkmatige snelheid langs de staaf omlaag.",
    "Twee tandwielen aan de voet laten de staaf met de schroef meedraaien. Terwijl de staaf draait, beweegt de beitel erlangs, dus de beitel tekent een spiraal. De afstand die de beitel in één omwenteling van de staaf aflegt is de afstand tussen de windingen. Als de beitel het eind bereikt, wordt hij teruggetrokken en begint een nieuwe staaf.",
    "Een groot tandwiel op de staaf laat hem langzaam draaien, dus de beitel beweegt bij elke omwenteling ver en de windingen liggen ver uit elkaar. Een klein tandwiel doet het tegenovergestelde. Probeer de drie keuzes en vergelijk de donkere spiralen."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De bovenbalk, de voet, de geleidestaaf die het karretje tegen draaien houdt, de tand, de afmetingen en het aantal tanden van de tandwielen zijn verzonnen. Brown tekent de twee tandwielen als één breed tandwiel. Hier grijpen ze direct in elkaar, dus de nieuwe draad windt de tegenovergestelde kant op als de draad van de leischroef. Echte machines voegen een derde tandwiel toe om dat te verhelpen. De beitel wordt teruggetrokken en het karretje opgewonden om een nieuwe staaf te beginnen, wat Brown niet toont. De keuze van de tandwielen is toegevoegd om te laten zien wat het verandert.",
  values: { " turns": " omwentelingen" },
  text: "De draaiing van de schroef aan de linkerkant brengt een gelijkmatige rechtlijnige beweging voort van een beitel die een andere schroefdraad snijdt. De spoed van de te snijden schroef kan worden gevarieerd door de afmetingen van de wielen aan het eind van het frame te veranderen."
});
