M507.tr(179, {
  title: "Omkeermechanisme voor een enkele machine",
  lede: "Een machine-as duwt zijn klep heen en weer via een stang met een ingekeepte punt. Til de stang eraf, schuif de klep met een handhefboom en laat de stang weer zakken. De machine draait nu de andere kant op.",
  alt: "Een as met een ronde schijf erop, uit het midden, in een ring. Een lange stang loopt van de ring naar links en eindigt in een inkeping die rust op een pen op een schuivende klepstang. Een opstaande handhefboom links is met een korte schakel verbonden met de klepstang.",
  parts: {
    disc: { name: "As en schijf", note: "Een ronde schijf die uit het midden zit, een excentriek. Hij zit los op de as. Een kleine aanslag op de as duwt hem rond, en de schijf kan een halve omwenteling doorschuiven als de as van richting verandert." },
    rod: { name: "Excentriekstang", note: "Verbonden met de ring om de schijf. Het verre uiteinde heeft een inkeping en een scharnier, zodat dat uiteinde van de pen kan worden getild." },
    valve: { name: "Klepstang", note: "Schuift heen en weer en bedient de klep van de machine. Kijk naar de rode pen. De inkeping valt erop." },
    lever: { name: "Opstaande hefboom", note: "Draait om een pen onderaan. Een korte schakel verbindt hem met de klepstang. De hefboom bewegen laat de klepstang schuiven." }
  },
  controls: { r: { label: "Excentriekstang", options: { down: "Omlaag", up: "Omhoog" } } },
  readouts: { d: "As", v: "Klep", r: "Stang" },
  how: [
    "De as draait de schijf, en de ring om de schijf duwt de lange stang heen en weer. De inkeping aan het uiteinde van de stang zit op de rode pen, dus de klepstang beweegt mee. De klep laat stoom in de machine.",
    "Om de machine om te keren til je de stang op. De inkeping verlaat de pen en de klepstang is vrij. De handhefboom schuift hem nu naar de andere kant. De as draait de andere kant op, en de losse schijf schuift een halve omwenteling door op de as.",
    "Kies omhoog en kijk hoe de hefboom zwaait en de as van richting verandert. Kies dan omlaag. De inkeping wacht tot hij over de pen komt en valt er dan op. Probeer het nog een keer om terug te gaan."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De as, de basis, het lager, de geleider en het scharnier in de stang zijn verzonnen. De aanslag die de losse schijf duwt ook. De afmetingen zijn gokjes, en de schijf is met een kleine slag getoond. In de tekening blijft de hefboom stilstaan terwijl de machine draait, maar hier zwaait hij een beetje mee met de klepstang.",
  values: { "Down": "Omlaag", "Up": "Omhoog", "Waiting": "Wacht", "Rising": "Stijgt", "Dropping": "Zakt", " rpm": " tpm" },
  text: "Omkeermechanisme voor een enkele machine. Als de excentriekstang wordt opgetild, komt de klepspil vrij. De machine kan dan worden omgekeerd door de opstaande hefboom te bewegen, waarna de excentriekstang weer wordt neergelaten. De excentriek zit in dit geval los op de as en wordt aangedreven door een uitsteeksel op de as dat werkt op een bijna halfronde uitsteeksel aan de zijkant van de excentriek, waardoor de excentriek bij het omkeren van de kleppen een halve slag op de as kan draaien."
});
