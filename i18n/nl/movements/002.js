M507.tr(2, {
  title: "Katrollen en een gekruiste riem",
  lede: "Twee katrollen zijn verbonden door een riem die tussen de katrollen over zichzelf kruist. Door het kruis draait de bovenste katrol de andere kant op dan de onderste. Zo laat je makkelijk een as achteruit draaien.",
  alt: "Twee katrollen met spaken, de ene boven de andere, verbonden door een platte riem die tussen de katrollen over zichzelf kruist. De onderste katrol drijft aan en de bovenste draait de andere kant op.",
  parts: {
    drive: { name: "Aandrijfkatrol", note: "De onderste katrol. Een motor draait haar as, en zij trekt de riem mee." },
    driven: { name: "Aangedreven katrol", note: "De bovenste katrol. De riem laat haar de andere kant op draaien. Kijk naar haar donkere spaak om te zien hoe snel ze gaat." },
    belt: { name: "Riem", note: "Een platte lus van leer, tussen de katrollen gekruist. Elke helft krijgt een halve draai, zodat steeds dezelfde kant de katrollen raakt. Kijk naar het rode merkteken dat rondgaat." },
    shaft: { name: "Assen", note: "Elke katrol zit vast op een as. De assen draaien in lagers op het frame erachter." }
  },
  controls: { size: { label: "Grootte van de bovenste katrol", options: { "0.5": "De helft", "1": "Gelijk", "2": "Dubbel" } } },
  readouts: { in: "Onderste katrol", out: "Bovenste katrol" },
  how: [
    "De riem verlaat de onderste katrol aan de ene kant en bereikt de bovenste katrol aan de andere kant. Daarom trekt hij de bovenste katrol de andere kant op. De twee helften van de riem schuren langs elkaar waar ze kruisen.",
    "De riem glijdt niet, dus beide randen bewegen even snel als de riem. Een katrol die twee keer zo breed is, draait half zo snel.",
    "Probeer de bovenste katrol half zo groot, dan twee keer zo groot. Kijk waar de riem kruist. Het kruis schuift dichter naar de kleinere katrol."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De groottes, de afstand tussen de assen en het frame erachter zijn verzonnen. Brown tekent beide katrollen even groot; de andere twee groottes zijn toegevoegd om de snelheidsverandering te laten zien. Zijn tekst beschrijft ook drie katrollen en twee riemen om een as beide kanten op te laten draaien; dat is hier niet te zien.",
  text: "Verschilt van 1 doordat een gekruiste riem de open riem vervangt. In dit geval is de draairichting van de katrollen omgekeerd. Door drie katrollen naast elkaar op de aan te drijven as te plaatsen, de middelste vast en de beide andere los op de as, en zowel een open als een gekruiste riem te gebruiken, kan de draairichting van die as worden omgekeerd zonder de aandrijver stil te zetten of om te keren. De ene riem loopt steeds op de vaste katrol en de andere op een van de losse katrollen. De as wordt in de ene of de andere richting aangedreven, naargelang de open of de gekruiste riem op de vaste katrol ligt."
});
