M507.tr(275, {
  title: "Worm en tandheugel",
  lede: "Een schroef staat op een verticale as naast een rechte tandenstang, een tandheugel genoemd. Als de schroef draait, duwt de schroefdraad de tanden voort en schuift de tandheugel in zijn eigen lengte omhoog of omlaag. Draai de schroef de andere kant op en de tandheugel komt terug.",
  alt: "Een hoge platte stang met tanden langs de rechterkant staat rechtop. Ernaast loopt een schroefdraad rond een verticale as, met de draad tussen de tanden van de stang.",
  parts: {
    worm: { name: "Worm", note: "Een schroef op een verticale as, een worm genoemd. Hij draait. Kijk naar de rode streep op zijn as." },
    rack: { name: "Tandheugel", note: "Een hoge stang met tanden aan een kant. De schroefdraad zit tussen de tanden. Hij schuift op en neer maar kan niet draaien. Kijk naar het rode merkteken erop." }
  },
  controls: { starts: { label: "Worm", options: { "1": "Een draad", "2": "Twee draden" } } },
  readouts: { t: "Worm", x: "Tandheugel" },
  speed: { label: "Draaisnelheid", unit: " per min" },
  how: [
    "De schroef draait op zijn as. De draad loopt eromheen zoals de draad van een bout. Hij zit in een opening tussen twee tanden van de tandheugel. Als de schroef draait, glijdt de draad langs de as, dus hij duwt een tand en de tandheugel beweegt.",
    "In een omwenteling van de schroef verschuift de draad over de afstand van de ene draad naar de volgende. Dat is dezelfde afstand als van de ene tand naar de volgende. Een omwenteling schuift de tandheugel dus een tand op. Een tandheugel is een goede manier om een draaiing om te zetten in een langzame, sterke, rechte duw.",
    "De schroef draait een paar keer de ene kant op en dan een paar keer terug. Probeer Een draad en dan Twee draden. Met twee draden schuift elke omwenteling de tandheugel twee tanden op. De schroef draait evenveel, maar de tandheugel gaat twee keer zo ver."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De worm en de tandheugel zijn zoals getekend. De plaat erachter, de twee lagers, de rail waarop de tandheugel schuift, de maten en het aantal tanden zijn verzonnen. De schroef draait heen en weer omdat de tandheugel niet oneindig lang is. De worm met twee draden is toegevoegd om te vergelijken.",
  values: { " turns": " omwentelingen", " mm down": " mm omlaag" },
  text: "De draaiende beweging van de worm geeft een rechtlijnige beweging aan de tandheugel."
});
