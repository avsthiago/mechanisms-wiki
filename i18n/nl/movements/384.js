M507.tr(384, {
  title: "Helicograaf",
  lede: "Een klein wiel loopt rond een pen die in het papier is gestoken en tekent een spiraal. Het wiel zit op een schroef, dus bij elke keer rollen kruipt het ook langs de schroef. Zo gaat het langzaam verder van de pen af, of er dichterbij.",
  alt: "Een pen met een platte kop staat in een vel papier. Een draadstang zit vast aan een plaat op de pen en ligt plat boven het papier. Dicht bij het verre eind rust een klein wiel met een gekartelde rand, vastgehouden door een moer, op het papier.",
  parts: {
    pin: { name: "Middenpen", note: "Steekt in het papier en beweegt niet. Al het andere draait eromheen." },
    arm: { name: "Schroefstang", note: "Een staaf met schroefdraad, vast aan een plaat die op de pen draait. Hij draait niet om zijn eigen lengteas." },
    wheel: { name: "Wiel en moer", note: "Het wiel is op de staaf geschroefd. Het rolt over het papier en loopt tijdens het draaien langs de schroefdraad. Kijk naar de rode streep om het te zien draaien." },
    paper: { name: "Papier", note: "Gekleurd overdrukpapier ligt er met de kleurkant omlaag op, zodat het drukkende wiel een lijn achterlaat." }
  },
  controls: { pitch: { label: "Schroefdraad op de staaf", options: { "3": "Fijn", "6": "Grof" } } },
  speed: { label: "Draaisnelheid" },
  readouts: { n: "Omwentelingen", r: "Afstand tot pen", g: "Ruimte tussen lijnen" },
  viewLabels: { top: "Papier" },
  how: [
    "Duw de staaf rond de pen en het wiel rolt over het papier. Het wiel zit op de staaf geschroefd als een moer op een bout. Terwijl het rolt, beweegt het dus ook langs de staaf. De lijn die het achterlaat is geen cirkel maar een spiraal.",
    "Hoe verder het wiel van de pen af is, hoe langer zijn rondje, en hoe vaker het draait. Meer draaien betekent meer schroefdraad, dus het gaat elke keer verder naar buiten. Daarom worden de ruimten tussen de lijnen naar buiten toe breder. Draai de staaf de andere kant op en het wiel loopt langs dezelfde spiraal terug naar binnen.",
    "De schroefdraad bepaalt hoe ver het wiel beweegt bij elke draai. Probeer Fijn, dan Grof, en vergelijk hoe dicht de lijnen liggen."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De maten van het wiel, de staaf en de schroefdraad zijn verzonnen. De staaf wordt voor je rondgedraaid, naar het eind van de schroefdraad en dan terug. De getekende lijn wordt getoond waar het wiel raakt; het overdrukpapier zelf is weggelaten.",
  values: {},
  text: "Helicograaf, of werktuig om schroeflijnen te beschrijven. Het kleine wiel beschrijft, door te draaien om het vaste middelpunt, een krul of spiraal door langs de as met schroefdraad naar beide kanten te bewegen, en geeft die door aan tekenpapier waarop overdrukpapier is gelegd met de gekleurde kant omlaag."
});
