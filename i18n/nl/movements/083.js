M507.tr(83, {
  title: "Getande bogen op een wiegende as",
  lede: "Een stang schuift heen en weer en wiegt een as. Twee getande bogen op de as duwen om beurten een plat getand wiel. Het wiel blijft dus één kant op draaien, met maar korte pauzes.",
  alt: "Een wiel ligt plat, met een ring van schuine tanden op zijn bovenvlak. Erboven loopt een as van voor naar achter. Een getande boog hangt aan de as voor het wiel en een andere erachter. Een korte hefboom staat omhoog aan het voorste eind van de as, en een schuine stang verbindt hem met een geleider rechts.",
  parts: {
    rod: { name: "Schuivende stang", note: "Schuift heen en weer door een geleider die op een pen kan kantelen. Hij wiegt de hefboom aan de voorkant van de as." },
    wheel: { name: "Palrad", note: "Een plat wiel met schuine tanden op zijn bovenvlak, een palrad genoemd. Kijk naar de rode streep: hij draait altijd maar één kant op." },
    arcs: { name: "Getande bogen", note: "Twee bogen met schuine tanden, een boven de voorkant van het wiel en een boven de achterkant. Hun tanden hellen de tegengestelde kant op. Degene die duwt, wordt rood." },
    shaft: { name: "Wiegende as", note: "Wiegt heen en weer en draagt de hefboom en een houder voor elke boog. Elke boog kan in zijn houder op en neer schuiven." },
    springs: { name: "Veren", note: "Drukken elke boog omlaag op het wiel. Ze laten een boog stijgen als hij terugglijdt over de tanden." }
  },
  controls: { stroke: { label: "Slag van de stang", presets: { "2": "Minimaal", "8": "Kort", "26": "Lang" } } },
  speed: { label: "Snelheid van de stang", unit: " per min" },
  readouts: { in: "Stang", out: "Wiel" },
  how: [
    "De stang schuift en wiegt de as heen en weer. Beide bogen zwaaien mee, dus hun laagste tanden bewegen links en rechts over het wiel. De voorste boog zit boven de voorrand van het wiel en de achterste boog boven de achterrand.",
    "Als de bogen naar rechts zwaaien, grijpen de tanden van de voorste boog in de tanden van het wiel en duwen ze de voorrand naar rechts. Als ze naar links zwaaien, grijpt de achterste boog en duwt hij de achterrand naar links. Beide duwen draaien het wiel dezelfde kant op. De boog die niet duwt, rijdt omhoog over de schuine tanden, en zijn veren drukken hem weer omlaag.",
    "Kijk welke boog rood wordt, en kijk hoe de andere opstijgt. Probeer Minimaal. De bogen zwaaien minder dan één tand, dus ze grijpen nooit een nieuwe tand en het wiel stopt. Probeer dan Kort en Lang, en vergelijk hoe ver het wiel draait."
  ],
  note: "Dit model is nagebouwd naar Brown's beschrijving en tekening. Brown tekent alleen de voorste boog; de achterste is toegevoegd zoals hij beschrijft. Het frame boven het wiel, de geleider voor de stang, de houders waarin elke boog kan stijgen, de veren, het aantal tanden en alle afmetingen zijn verzonnen. Een boog zwaait in een cirkel terwijl de tanden van het wiel plat liggen, dus de twee rijen tanden kunnen niet perfect passen. De tanden van de boog zijn iets smaller, iets korter en iets wijder uit elkaar gemaakt, zodat elke boog helemaal in de tanden zakt voordat hij duwt. Een echt wiel zou tussen de duwen een beetje doorrollen. Hier stopt het meteen.",
  values: { " turns": " omwentelingen" },
  text: "Een bijna ononderbroken draaiende beweging wordt aan het wiel, D, gegeven door twee bogen met palvlak, C, waarvan er één aan elke kant van het palrad, D, werkt. Deze bogen (waarvan er maar één is getoond) zitten vast op dezelfde wiegas, B, en hebben hun tanden de tegengestelde kant op staan. De wiegas wordt bewogen door een heen en weer gaande rechtlijnige beweging aan de stang, A. De bogen moeten veren hebben, zodat elk kan stijgen om zijn tanden over die van het wiel te laten glijden bij beweging in één richting."
});
