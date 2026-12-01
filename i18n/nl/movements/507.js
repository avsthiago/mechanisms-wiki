M507.tr(507, {
  title: "Planetair stelsel voor zeer langzame beweging",
  lede: "Zeven tandwielen zijn zo opgesteld dat twee bijna gelijke bewegingen elkaar opheffen. Wat overblijft is minuscuul. De arm bovenaan moet 25.000 keer rondgaan om het grote tandwiel opzij maar één keer te laten draaien.",
  alt: "Een rechtopstaande vaste as op een voet. Twee buizen draaien erop, de een in de ander, elk met een klein kegeltandwiel laag en een groot plat tandwiel hoog. Een groot kegeltandwiel op een beugel rechts grijpt in beide kleine kegeltandwielen. Bovenaan reikt een arm naar links die nog twee platte tandwielen draagt, aan elkaar vast, die in de twee op de buizen grijpen.",
  parts: {
    arm: { name: "Arm", note: "Draait vrij bovenop de vaste as en draagt het paar tandwielen rond. Zijn snelheid wordt door de snelheidsschuif ingesteld." },
    pair: { name: "Tandwielen op de arm", note: "Twee tandwielen die aan elkaar vastzitten op een pen aan het uiteinde van de arm. Elk grijpt in een van de twee tandwielen op de buizen." },
    long: { name: "Lange buis", note: "Draait op de vaste as. Hij heeft het bovenste tandwiel aan zijn bovenuiteinde en het onderste kleine kegeltandwiel aan zijn voet. De donkere nop op het tandwiel laat zien dat het kruipt." },
    short: { name: "Korte buis", note: "Draait op de lange buis. Hij heeft het tweede tandwiel en het bovenste kleine kegeltandwiel. Hij kruipt de andere kant op dan de lange buis." },
    big: { name: "Groot tandwiel", note: "Een kegeltandwiel op een beugel. Het grijpt in beide kleine kegeltandwielen, dus de twee buizen moeten tegengestelde kanten op draaien. Kijk naar de rode nop bij zijn rand." }
  },
  controls: { fast: { label: "Tijd", options: { "1": "Echte snelheid", "200": "200 keer sneller" } } },
  readouts: { a: "Arm", e: "Bovenste tandwiel", c: "Groot tandwiel" },
  speed: { label: "Snelheid van de arm", unit: " rpm" },
  how: [
    "De arm zwiept rond en zijn paar tandwielen rolt rond de twee tandwielen eronder. Die twee tandwielen lijken nauwelijks te bewegen. Het grote tandwiel opzij grijpt in beide buizen, een boven en een onder zijn midden, dus de buizen kunnen alleen met dezelfde snelheid de tegengestelde kanten op draaien.",
    "De twee tandwielen op de arm zitten aan elkaar vast, dus ze moeten samen draaien. Het bovenste paar tandwielen heeft 61 en 49 tanden en het onderste paar 51 en 41. Die twee verhoudingen zijn bijna gelijk, maar niet helemaal. Om aan beide te voldoen moeten de buizen één omwenteling kruipen voor elke 2.500 omwentelingen van de arm. Het grote tandwiel heeft tien keer zoveel tanden als de kleine kegeltandwielen, dus het draait nog tien keer langzamer.",
    "Op echte snelheid zie je het grote tandwiel niet bewegen. Kies 200 keer sneller. De arm wordt een waas, de twee nokken op de tandwielen drijven de tegengestelde kanten op, en de rode nop op het grote tandwiel kruipt alleen maar."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening, met de aantallen tanden die hij geeft. Met die aantallen zouden de twee paren tandwielen niet even ver uit elkaar staan, dus het onderste paar heeft iets grotere tanden. De voet, de beugel, de kragen en de nokken zijn verzonnen. De snelle stand versnelt alleen de tijd; de tandwielen blijven hetzelfde.",
  values: {},
  text: "Nog een vorm van planetair stelsel, ontworpen om een zeer langzame beweging te verkrijgen. m is een vaste as waarop een lange huls los is geplaatst, aan wiens onderuiteinde een wiel, D, en aan wiens bovenuiteinde een wiel, E, vastzit. Op deze lange huls is een kortere geplaatst die aan haar uiteinden de wielen, A en H, draagt. Een wiel, C, grijpt in zowel D als A, en een draagarm van het stelsel, m, n, die vrij op de as, m, p, draait, draagt op een stift bij n de verenigde wielen, F en G. Als A 10 tanden heeft, C 100, D 10, E 61, F 49, G 41 en H 51, zijn er 25.000 omwentelingen van de draagarm van het stelsel, m, n, voor een van het wiel, C."
});
