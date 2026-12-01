M507.tr(309, {
  title: "Mudge's zwaartekrachtechappement",
  lede: "Een gewicht probeert het tandwiel te laten draaien. Twee verzwaarde armen, paletten genoemd, houden het om beurten tegen. Het wiel tilt elke arm een stukje op, en de arm duwt de slinger dan met zijn eigen gewicht terwijl hij terugvalt. Het wiel raakt de slinger nooit aan, dus elke duw is even groot.",
  alt: "Een wiel met dertig puntige tanden. Erboven lopen twee armen schuin omlaag naar links en rechts vanaf twee pennen naast elkaar, als een dak over het wiel. Elke arm draagt een kogelgewicht op een kort steeltje en heeft onderaan een klein ingekerfd blokje dat op de tanden rust. Vanaf elke pen hangt een lange dunne staart langs het wiel naar beneden tot een pen onderaan. Een slinger hangt in het midden, met een korte balk dwars erover tussen de twee staartpennen.",
  parts: {
    wheel: { name: "Echappementswiel", note: "Een gewicht, dat je niet ziet, probeert het met de klok mee te laten draaien. De tanden tillen de paletten op en worden er dan door tegengehouden. Kijk naar de rode tand." },
    pallets: { name: "Paletten", note: "Twee armen, elk draaiend op zijn eigen pen. Onder elke arm zit een helling die eindigt in een haak. Van elke arm hangt een lange staart naar een pen naast de slinger." },
    weights: { name: "Gewichten", note: "Een bal op elke paletarm. Zijn gewicht trekt de arm omlaag naar het wiel, en dat is wat de slinger duwt." },
    pend: { name: "Slinger", note: "Zwaait tussen de twee staartpennen. Hij tilt elk palet van zijn tand en wordt teruggeduwd door het gewicht van het palet." }
  },
  controls: { drive: { label: "Trek van het gewicht aan het wiel", presets: { "0.5": "Zwak", "1": "Gemiddeld", "2": "Sterk" } } },
  readouts: { beat: "Slagen", swing: "Uitslag", jump: "Staptijd" },
  how: [
    "Elk palet is een arm met een kogelgewicht, die op zijn eigen pen bovenaan draait. Onder de arm zit een schuin vlak dat eindigt in een kleine haak. Een tand van het wiel glijdt langs de helling en tilt de arm op. Dan loopt de tand tegen de haak en staat het wiel stil.",
    "Van elk palet hangt een lange staart naar een pen naast de slinger. De slinger zwaait naar buiten, raakt de pen en tilt de arm nog wat hoger. De haak komt vrij van de tand. Het wiel springt vooruit en tilt de andere arm op. Dan zwaait de slinger terug en valt de eerste arm met hem mee. Geen tand houdt hem nu omhoog, dus hij valt verder dan hij was opgetild. Die extra val is de duw die de slinger in beweging houdt.",
    "De duw komt van het gewicht van het palet, niet van het wiel. Probeer Zwak, dan Sterk. Het wiel springt sneller, maar de slinger zwaait net zo ver als eerst. Een klok als deze loopt goed, ook als de trek op het wiel verandert."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown tekent de slinger niet, dus de stang, de balk erover die de twee staartpennen raakt en het gewicht zijn verzonnen. De staarten hangen dichter bij elkaar dan getekend. De precieze vorm van de hellingen en haken, de achterplaat, de aanslagpennen, de basis en alle maten zijn verzonnen. Het gewicht dat het wiel laat draaien is weggelaten. In dit model wrijft niets. Alleen de lucht remt de slinger en het wiel af.",
  values: { " a min": " per min" },
  text: "Mudge's zwaartekrachtechappement. De paletten A en B zitten, in plaats van op één spil, op twee, zoals bij C getoond. De slinger beweegt tussen de vorkpennen P en Q en tilt zo bij elke trilling een van de verzwaarde paletten uit het wiel. Als de slinger terugkeert, valt het palet met hem mee, en het gewicht van het palet geeft de impuls."
});
