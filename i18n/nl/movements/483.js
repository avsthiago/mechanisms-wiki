M507.tr(483, {
  title: "Droge gasmeter",
  lede: "Deze meter telt gas zonder dat er water in zit. Het gas vult om de beurt twee paar leren balgen en duwt hun platen heen en weer. De platen bedienen een klep die het gas naar de volgende balg stuurt, en elke vulling wordt geteld.",
  alt: "Een frame met een plank bovenin. Onder de plank hangen twee ronde leren balgen naast elkaar, elk in tweeën gedeeld door een ronde plaat in het midden. Rechtopstaande stangen achter de balgen worden door de platen heen en weer gewiegd. Boven de plank zit een ronde klep onder een kleine brug, met bovenop een kruk die met schakels aan de stangen is verbonden.",
  parts: {
    bellows: { name: "Balgen", note: "Leren zakken, twee aan elke kant. Elk wordt met gas gevuld en dan weer leeggeknepen. Hun inhoud is bekend." },
    plates: { name: "Platen en staande stangen", note: "Elke bewegende plaat wordt door het gas heen en weer geduwd. Armen draaien de staande stang erachter een beetje naar beide kanten." },
    links: { name: "Kruk en schakels", note: "Schakels verbinden de twee stangen met een kruk. De twee pennen van de kruk staan een kwartslag uit elkaar, dus de kruk loopt nooit vast. Kijk naar het rode merkteken." },
    valve: { name: "Klep", note: "Draait mee met de kruk. Hij laat gas in de zakken die zich vullen en uit de zakken die leeglopen." }
  },
  readouts: { f: "Vullingen", v: "Gas" },
  speed: { label: "Gasstroom", unit: " omw./min" },
  how: [
    "Elke bewegende plaat verdeelt zijn kant in twee leren zakken. De klep laat gas in een zak, en het gas duwt de plaat op. De zak aan de andere kant van de plaat wordt samengeknepen en het gas eruit gaat naar het huis. Dan verwisselt de klep de twee.",
    "De platen kunnen zelf niets laten draaien, dus elke plaat wiegt een staande stang erachter. Schakels aan de bovenkant van de twee stangen laten de kruk draaien, en de kruk laat de klep draaien. De twee kanten bewegen een kwartslag na elkaar, dus de ene plaat duwt altijd krachtig terwijl de andere aan het eind van zijn slag omkeert.",
    "Elke zak bevat een bekende hoeveelheid gas, dus elke vulling telt evenveel. Verander de gasstroom: de platen bewegen sneller, maar het gas dat bij elke vulling wordt geteld blijft gelijk."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown's klep is een schuifklep; hier is hij getekend als een ronde klep die draait, en zijn kanalen zijn niet te zien. De armen, de schakels, de brug over de klep, de afmetingen en de hoeveelheid gas per omwenteling zijn verzonnen. De teller is weggelaten; de meters op het scherm doen zijn werk.",
  values: {},
  text: "Droge gasmeter. Bestaat uit twee balgachtige kamers, A, A', die om de beurt met gas worden gevuld en geleegd door een klep, B, die lijkt op de schuifklep van een stoommachine en door de kamers, A, A', wordt bewogen. Omdat de inhoud van de kamers bekend is en het aantal keren dat ze worden gevuld door een wijzerwerk wordt bijgehouden, wordt de hoeveelheid gas die door de meter gaat op de wijzerplaten aangegeven."
});
