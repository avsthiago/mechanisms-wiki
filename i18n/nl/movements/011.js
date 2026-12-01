M507.tr(11, {
  title: "Riem naar een haakse as, zonder geleidekatrollen",
  lede: "Een riem brengt het draaien over van de ene liggende as naar een andere die hem onder een rechte hoek kruist. De riem draait aan elke kant gewoon een kwartslag, dus geleidekatrollen zijn niet nodig. Het addertje is dat het maar één kant op werkt.",
  alt: "Een brede trommel op een liggende as bovenaan, en daaronder rechts een katrol met spaken waarvan de as naar jou wijst. Eén platte riem loopt recht ertussen en draait aan elke kant een kwartslag.",
  parts: {
    drive: { name: "Bovenste trommel", note: "Een brede trommel op de bovenste as, die van links naar rechts loopt. Ze draait de hele tijd en trekt de riem mee. Kijk naar de donkere streep op haar uiteinde." },
    driven: { name: "Onderste katrol", note: "Een katrol met spaken op een as die recht naar jou wijst. Ze zit rechts van de trommel en ervoor. Kijk naar haar donkere spaak." },
    belt: { name: "Riem", note: "Eén platte lus van leer. Elk stuk maakt tussen de katrollen een kwartslag. Kijk naar het rode merkteken dat rondgaat." }
  },
  controls: { dir: { label: "Draai de trommel", options: { "1": "Vooruit", "-1": "Achteruit" } } },
  readouts: { in: "Trommel", out: "Onderste katrol", belt: "Riem" },
  how: [
    "De trommel trekt de riem langs zijn voorkant omlaag. De riem loopt naar de rechterkant van de onderste katrol en gaat eronderdoor. Dan klimt hij recht omhoog en loopt terug naar de achterkant van de trommel.",
    "Een riem blijft alleen op een katrol zitten als hij recht aankomt, in lijn met het midden van de rand. Hier verlaat elk stuk de ene katrol precies in lijn met het midden van de andere. Daarom staat de onderste katrol opzij en naar voren. Elk stuk draait onderweg een kwartslag.",
    "Probeer vooruit, dan achteruit. Achteruit komt elk stuk schuin aan, dus de riem kruipt zijwaarts over de randen en valt eraf. Schakel terug voor hij valt en kijk hoe hij terug naar het midden kruipt. Kies vooruit om een gevallen riem terug te leggen."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De groottes, de afstand tussen de assen en het frame zijn verzonnen. Brown zegt niet welke katrol aandrijft; hier is dat de trommel. Hoe snel de riem zijwaarts kruipt, is berekend uit waar elk stuk landt, alsof de riem nooit zijwaarts over een rand gleed. Een echte riem glijdt een beetje, dus hij kan trager wegkruipen.",
  values: { "off": "eraf", "sliding": "glijdt", "on": "erop" },
  text: "Een andere manier om hetzelfde resultaat als bij 3 te bereiken, zonder geleidekatrollen."
});
