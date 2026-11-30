M507.tr(3, {
  title: "Riem om een hoek op geleidekatrollen",
  lede: "Een riem brengt het draaien over van de ene as naar een andere as die een andere kant op wijst, onder een rechte hoek. Twee kleine geleidekatrollen leiden de riem om de hoek. Elke katrol draagt de ene helft van de riem.",
  alt: "Een grote katrol met spaken rechtsboven, twee kleine geleidekatrollen naast elkaar linksboven, en onderaan een katrol waarvan de as van links naar rechts loopt. Eén platte riem loopt van de grote katrol over de geleidekatrollen en omlaag naar de onderste katrol.",
  parts: {
    drive: { name: "Aandrijfkatrol", note: "De grote katrol rechtsboven. Haar as wijst recht naar jou toe. Zij trekt de riem mee." },
    driven: { name: "Aangedreven katrol", note: "De katrol onderaan. Haar as loopt van links naar rechts, onder een rechte hoek met de bovenste as. Draai het model om haar donkere spaak te volgen." },
    guide: { name: "Geleidekatrollen", note: "Twee kleine katrollen naast elkaar op één vaste pen. Elke katrol leidt één helft van de riem om de hoek. Ze draaien in tegengestelde richting." },
    belt: { name: "Riem", note: "Eén platte lus van leer. Op weg omlaag naar de onderste katrol maakt elke helft een kwartslag. Kijk naar het rode merkteken dat rondgaat." }
  },
  controls: { dir: { label: "Draai de bovenste katrol", options: { "1": "Vooruit", "-1": "Achteruit" } } },
  readouts: { in: "Bovenste katrol", out: "Onderste katrol", gd: "Geleidekatrollen" },
  how: [
    "De bovenste katrol trekt de riem. De ene helft loopt naar links over de voorste geleidekatrol en valt recht omlaag. Hij gaat onder de onderste katrol door, komt omhoog naar de achterste geleidekatrol en loopt terug naar de bovenste katrol.",
    "Op weg omlaag maakt elke helft van de riem een kwartslag. Zo ligt hij plat op de onderste katrol, waarvan de as een andere kant op wijst. De twee helften bewegen in tegengestelde richting, dus de geleidekatrollen draaien tegengesteld. Daarom zijn het er twee.",
    "Probeer vooruit, dan achteruit. De riem werkt even goed in beide richtingen. Een riem die rechtstreeks van de ene as naar de andere is gedraaid, zonder geleidekatrollen, loopt van zijn katrollen af als je hem achteruit draait."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening en beschrijving. De groottes, de afstand tussen de assen en het frame zijn verzonnen. Brown zegt niet welke katrol aandrijft; hier is dat de grote. De twee geleidekatrollen delen één pen, dus de riem loopt een beetje schuin naar de bovenste katrol. Bij een echte aandrijving zou je ze iets kantelen zodat de riem recht aanloopt.",
  text: "Een manier om beweging over te brengen van een as op een andere as die er haaks op staat, met behulp van geleidekatrollen. Er zijn twee van deze katrollen, naast elkaar, een voor elk blad van de riem."
});
