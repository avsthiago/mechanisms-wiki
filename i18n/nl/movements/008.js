M507.tr(8, {
  title: "Snelheidskatrollen",
  lede: "Twee trapkatrollen zijn verbonden door één riem. Leg je de riem op een ander paar treden, dan verandert de snelheid van de onderste as. Een draaibank gebruikt dit om langzaam te draaien voor grote, harde klussen en snel voor kleine.",
  alt: "Twee trapkatrollen op liggende assen, de ene boven de andere, elk een stapel van drie treden. De stapels wijzen tegengesteld. Eén platte riem loopt tussen een bijpassend paar treden.",
  parts: {
    drive: { name: "Bovenste katrol", note: "Drie treden op één as, gedraaid door een machine met vaste snelheid. Ze trekt de riem mee. Kijk naar haar donkere streep." },
    driven: { name: "Onderste katrol", note: "Drie treden die de andere kant op wijzen, op de as die de draaibank aandrijft. Haar snelheid hangt af van op welke treden de riem ligt." },
    belt: { name: "Riem", note: "Eén platte lus van leer. Hij past op elk paar treden zonder langer of korter te worden gemaakt. Kijk naar het rode merkteken dat rondgaat." }
  },
  controls: { step: { label: "Riem op", options: { "2": "Langzaam", "1": "Midden", "0": "Snel" } } },
  readouts: { in: "Boven", out: "Onder" },
  how: [
    "De bovenste katrol draait met vaste snelheid en trekt de riem mee. De riem laat de onderste katrol draaien. Elke katrol is een stapel van drie treden. De stapels wijzen tegengesteld, dus een brede trede staat altijd tegenover een smalle.",
    "De riem legt op beide katrollen dezelfde afstand af. Een smalle trede moet dus vaker draaien dan een brede. Bij Snel loopt de riem van een brede trede boven naar een smalle trede onder, en draait de onderste katrol sneller. Bij Langzaam is het andersom.",
    "Eén riem moet op elk paar treden passen. Breed plus smal is niet helemaal genoeg: als de twee treden veel verschillen, heeft de riem wat extra nodig. Daarom zijn de smalle treden iets kleiner gemaakt. Probeer Langzaam, Midden en Snel. Dezelfde riem past op elk paar zonder los te gaan zitten."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening en beschrijving. De groottes, het aantal treden en het frame zijn verzonnen. Brown zegt niet welke katrol aandrijft; hier is dat de bovenste. De onderste treden zijn berekend uit de exacte lengte van een open riem, zodat dezelfde riem op alle drie de paren past. In een echte werkplaats verschuif je de riem met de hand terwijl de machine stilstaat. Hier schuift hij over terwijl alles draait, zodat je hem kunt volgen.",
  text: "Snelheidskatrollen, gebruikt voor draaibanken en andere werktuigmachines, om de snelheid te veranderen naargelang het werk dat wordt bewerkt."
});
