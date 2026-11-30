M507.tr(355, {
  title: "Gyroscoop",
  lede: "Een zware schijf draait binnen een ring. Eén kant van de ring rust op een paal en niets houdt de andere kant omhoog. Zolang de schijf snel draait, valt de ring niet. Hij beweegt in plaats daarvan langzaam rond de paal.",
  alt: "Een staande paal op een ronde voet. Een horizontale ring rust met een gebogen pen op de top van de paal en steekt naar één kant uit. In de ring staat een zware schijf op zijn kant op een spil die dwars door de ring loopt.",
  parts: {
    ring: { name: "Ring en pen", note: "Houdt de twee uiteinden van de spil vast. Zijn gebogen pen rust op de punt van de paal en kan alle kanten op kantelen of draaien." },
    disc: { name: "Schijf", note: "Een zwaar wiel dat op zijn spil draait. Kijk naar de rode streep om te zien of hij draait. Hij is getekend met een veel lagere snelheid dan in het echt." },
    post: { name: "Paal", note: "Staat stil. Alleen zijn punt raakt de pen, dus hij houdt de ring aan één kant omhoog en nergens anders." }
  },
  speed: false,
  controls: { spin: { label: "Schijf", options: { fast: "Snel", slow: "Langzaam", stop: "Stilstaand" } } },
  readouts: { d: "Schijf", p: "Rond de paal", t: "Doorhangen" },
  how: [
    "Kijk naar de ring. Hij wordt maar aan één kant omhoog gehouden, waar zijn pen op de paal rust. Je zou verwachten dat de andere kant valt. Zolang de schijf snel draait, blijft hij horizontaal en kruipt hij rond de paal.",
    "Het gewicht trekt de ring nog steeds omlaag. Maar een draaiende schijf kantelt niet in de richting waarin hij wordt geduwd. Hij draait zijwaarts ten opzichte van de duw. Dus de trek van het gewicht stuurt de ring rond de paal en niet omlaag. Een snelle schijf heeft maar een langzame drift nodig om zichzelf omhoog te houden.",
    "Probeer Langzaam. De schijf heeft minder draaiing, dus de ring knikt, zakt door en moet sneller rond de paal gaan. Probeer dan Stilstaand. Nu houdt niets hem omhoog en valt hij en hangt hij tegen de paal."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De paal is hoger getekend dan bij Brown zodat de ring ruimte heeft om te hangen, en het blok onder de voet is om dezelfde reden toegevoegd. De afmetingen en de twee snelheden zijn verzonnen. Elke keer dat je een snelheid kiest, wordt de ring opnieuw horizontaal losgelaten. De beweging is alleen uitgerekend uit het gewicht en de draaiing van de schijf. Het gewicht van de ring is weggelaten. Een beetje wrijving bij de pen laat het knikken wegsterven. De schijf vertraagt hier nooit, terwijl een echte dat wel zou doen. De schijf is getekend met 60 keer lagere snelheid dan in het echt.",
  text: "De gyroscoop of rotascoop, een instrument dat laat zien dat draaiende lichamen de neiging hebben hun draaivlak te behouden. De spil van de metalen schijf, C, is zo gemonteerd dat hij gemakkelijk draait in lagers in de ring, A. Als de schijf snel om zijn as wordt gedraaid en de tap, F, aan één kant van de ring, A, op het lager bovenin de pilaar, G, wordt gezet, lijken de schijf en de ring onverschillig voor de zwaartekracht en beginnen ze in plaats van te vallen om de verticale as te draaien."
});
