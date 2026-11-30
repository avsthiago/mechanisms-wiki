M507.tr(318, {
  title: "Regulateur van een horloge",
  lede: "Met een klein hefboompje op een horloge laat je het sneller of langzamer lopen. Twee pennen op de hefboom houden de opgerolde onrustveer vast. Als je de hefboom beweegt, verandert het stuk veer dat vrij kan buigen.",
  alt: "Een onrust met drie spaken, van voren gezien. Een fijne opgerolde veer zit op het midden, met de buitenkant vast in een klein blokje links. Een lange hefboom draait om het midden en wijst langs het wiel naar een gebogen schaal. Twee kleine pennen op de hefboom houden de buitenste winding van de veer vast. De schaal is links gemarkeerd met langzaam en rechts met snel.",
  parts: {
    balance: { name: "Onrust", note: "Zwaait de ene kant op en dan de andere, en bepaalt het tempo van het horloge. Kijk naar de rode stip op de rand." },
    spring: { name: "Onrustveer", note: "Een fijn opgerold strookje. Het binnenuiteinde draait met het wiel mee en het buitenuiteinde zit vast. Alleen het deel binnen de pennen buigt; het donkere deel erachter blijft stil." },
    lever: { name: "Regulateurhefboom", note: "Draait op een vaste ring rond het midden. De twee kleine pennen erop, de regulateurpennen, houden de veer ertussen vast." },
    stud: { name: "Stift", note: "Een klein blokje dat het buitenuiteinde van de veer vasthoudt. Het beweegt niet." }
  },
  controls: { lev: { label: "Hefboom", presets: { "-5": "Langzaam", "0": "Midden", "5": "Snel" } } },
  readouts: { len: "Gebruikte veer", beat: "Slagen", gain: "Wint" },
  how: [
    "De onrust zwaait heen en weer, en de opgerolde veer wordt mee opgewonden en weer losgelaten. De veer trekt het wiel altijd terug naar het midden, dus het blijft zwaaien. Bij elke zwaai gaat het horloge één tik verder.",
    "De twee pennen op de hefboom klemmen de buitenste winding van de veer vast. De veer kan alleen buigen tussen het wiel en de pennen; voorbij de pennen zit hij vast. Beweeg de hefboom naar rechts en de pennen schuiven langs de veer naar het midden toe. Er is dan minder veer vrij om te buigen, dus hij is stijver, en een stijvere veer laat het wiel sneller zwaaien.",
    "Een kleine beweging maakt een groot verschil voor een horloge, want het tikt de hele dag honderden keren per minuut. Probeer Langzaam, dan Snel en kijk hoeveel het horloge per dag wint of verliest."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De achterplaat, de brug die de stift en de ring vasthoudt en de maten zijn verzonnen. Het wiel zwaait veel langzamer dan een echt, zodat je het kunt volgen. Het tempo is alleen uitgerekend uit de vrije lengte van de veer, en de schaal op de plaat heeft geen echte eenheden.",
  values: { "Slow": "Langzaam", "Fast": "Snel", " a min": " per min", " min a day": " min per dag" },
  text: "Regulateur van een horloge. De onrustveer is aan haar buitenuiteinde bevestigd aan een vaste stift R en aan haar binnenuiteinde aan de as van de onrust. Een neutraal punt wordt in de veer gevormd bij P door haar tussen twee regulateurpennen in de hefboom te plaatsen, die om een vaste ring concentrisch met de as van de onrust kan draaien, en de veer trilt alleen tussen dit neutrale punt en de as van de onrust. Door de hefboom naar rechts te bewegen, wordt het werkzame deel van de veer door de regulateurpennen verkort en gaan de trillingen van de onrust sneller; en door hem naar links te bewegen ontstaat het tegenovergestelde effect."
});
