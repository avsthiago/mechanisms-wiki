M507.tr(486, {
  title: "Verticale windmolen",
  lede: "Een windmolen die plat draait, als een draaimolen, op een rechtopstaande as. Zijn wieken zwaaien om pennen, zodat ze aan de ene kant de wind vangen en aan de andere kant met de rand voorop door de wind terugglippen.",
  alt: "Van boven gezien: zes armen op een rechtopstaande vierkante as. Aan het einde van elke arm hangt een platte wiek aan een pen. Strepen laten de wind zien die omhoog over het plaatje waait.",
  parts: {
    sails: { name: "Wieken", note: "Platte planken die om rechtopstaande pennen zwaaien. Elk keert zijn vlak of zijn rand naar de wind." },
    arms: { name: "Armen", note: "Zes armen, boven en onder, die de pennen van de wieken dragen. Kijk naar de arm met de rode streep." },
    shaft: { name: "As", note: "Een vierkante rechtopstaande as die aan de armen vastzit. Beneden zou hij de machines van de molen aandrijven." }
  },
  controls: { mode: { label: "Wieken", options: { pivot: "Draaibaar", fixed: "Vast" } } },
  readouts: { r: "Molen", s: "Wiek van de rode arm" },
  speed: { label: "Wind", unit: " van 30" },
  how: [
    "De wind waait omhoog over het plaatje. Rechts bewegen de wieken dezelfde kant op als de wind. Ze staan er haaks op, dus hij duwt ze mee, zoals een hand een deur openduwt.",
    "Links komen de wieken terug tegen de wind in. Hier staat elke wiek met de rand voorop, dus hij glipt door de lucht met bijna geen tegendruk. De duw rechts is veel groter dan de duw links, dus de molen blijft draaien.",
    "Probeer vaste wieken. Nu kunnen ze niet zwaaien. De wieken links worden net zo hard teruggeduwd als die rechts vooruit worden geduwd, en de molen stopt."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De onderste armen, de voet en de afmetingen zijn verzonnen. Hier bepaalt een regel de hoek van elke wiek precies. Een echte molen zou aanslagen op de armen gebruiken en de wind de wieken laten zwaaien.",
  values: { "Fixed": "Vast", "Face on": "Met het vlak naar de wind", "Edge on": "Met de rand naar de wind", "Swinging": "Zwaaiend" },
  text: "Plattegrond van een verticale windmolen. De wieken zijn zo draaibaar opgehangen dat ze hun randen tonen als ze naar de wind terugkeren, maar hun vlakken aan de werking van de wind blootstellen, waarvan de richting wordt verondersteld die van de pijl te zijn."
});
