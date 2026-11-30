M507.tr(1, {
  title: "Katrollen en een open riem",
  lede: "Een riem loopt om twee wielen die katrollen heten. Als de ene katrol draait, sleurt de riem de andere mee. Beide draaien dezelfde kant op, en de assen mogen ver uit elkaar staan.",
  alt: "Twee katrollen met spaken, de ene boven de andere, verbonden door een platte riem die aan beide kanten recht omhoog loopt. De onderste katrol drijft aan en de bovenste volgt.",
  parts: {
    drive: { name: "Aandrijfkatrol", note: "De onderste katrol. Een motor draait haar as, en zij trekt de riem mee." },
    driven: { name: "Aangedreven katrol", note: "De bovenste katrol. De riem laat haar draaien. Kijk naar haar donkere spaak om te zien hoe snel ze gaat." },
    belt: { name: "Riem", note: "Een platte lus van leer. Hij grijpt de katrollen vast en glijdt niet. Kijk naar het rode merkteken dat rondgaat." },
    shaft: { name: "Assen", note: "Elke katrol zit vast op een as. De assen draaien in lagers op het frame erachter." }
  },
  controls: { size: { label: "Grootte van de bovenste katrol", options: { "0.5": "De helft", "1": "Gelijk", "2": "Dubbel" } } },
  readouts: { in: "Onderste katrol", out: "Bovenste katrol" },
  how: [
    "De onderste katrol draait en trekt de riem mee. De riem loopt aan de ene kant omhoog en aan de andere kant omlaag. Hij sleurt de bovenste katrol dezelfde kant op mee.",
    "De riem glijdt niet, dus beide randen bewegen even snel als de riem. Een katrol die twee keer zo breed is, moet half zo snel draaien om bij te blijven.",
    "Probeer de bovenste katrol half zo groot, dan twee keer zo groot. Vergelijk elke keer haar snelheid met die van de onderste."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De groottes, de afstand tussen de assen en het frame erachter zijn verzonnen. Brown tekent beide katrollen even groot; de andere twee groottes zijn toegevoegd om de snelheidsverandering te laten zien. Een echte riem rekt en slipt een beetje, dus de bovenste katrol zou een paar omwentelingen verliezen.",
  text: "Toont de overbrenging van kracht met eenvoudige katrollen en een open riem. In dit geval draaien beide katrollen in dezelfde richting."
});
