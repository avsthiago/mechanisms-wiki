M507.tr(220, {
  title: "Verschoven krukken met een sleuf",
  lede: "Twee assen liggen naast elkaar, niet op één lijn. Een pen op de ene kruk glijdt op en neer in een sleuf in de andere. De eerste as draait gelijkmatig, maar de tweede versnelt en vertraagt.",
  alt: "Twee evenwijdige assen die zijdelings ten opzichte van elkaar zijn verschoven. Een korte kruk op de voorste as draagt een pen die in de lange sleuf van een tweede kruk op de achterste as zit.",
  parts: {
    drive: { name: "Aandrijfkruk", note: "Draait met een vaste snelheid en neemt de pen in een cirkel mee." },
    driven: { name: "Kruk met sleuf", note: "Heeft een lange sleuf. Hij wordt door de pen rondgeduwd en draait bij elke omwenteling sneller en langzamer." },
    pin: { name: "Krukpen", note: "Vast aan de aandrijfkruk en vrij om in de sleuf te glijden. Kijk hoe ver hij van de tweede as zit." }
  },
  controls: { gap: { label: "Afstand tussen de assen", unit: " mm", presets: { 0: "Geen", 14: "Klein", 28: "Middel", 40: "Groot" } } },
  readouts: { in: "Aandrijving", out: "Aangedreven", reach: "Bereik pen" },
  how: [
    "Kijk naar de rode pen. De aandrijfkruk neemt hem in een cirkel mee. De pen zit in de sleuf van de tweede kruk, dus duwt hij die kruk met zich mee.",
    "Terwijl de pen rondgaat, glijdt hij langs de sleuf. Dicht bij de tweede as heeft hij maar een korte hefboom, dus zwaait de tweede kruk snel. Ver van de as is de hefboom lang en draait de kruk langzaam. Zo versnelt en vertraagt de tweede as bij elke omwenteling, terwijl de eerste gelijkmatig blijft.",
    "Probeer de schuifregelaar voor de afstand. Zonder afstand liggen de assen op één lijn en draaien ze even snel. Probeer dan een grote afstand en kijk hoe de aanduiding Aangedreven uitslaat."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown tekent de assen in de lucht, dus er zijn geen lagers getekend. De twee krukken liggen in aangrenzende platte lagen en de pen is lang genoeg gemaakt om door de sleuf te reiken. Alle maten zijn verzonnen. Brown toont één vaste afstand, en de schuifregelaar is toegevoegd.",
  text: "De twee krukassen lopen evenwijdig, maar liggen niet op één lijn. De omwenteling van de een brengt de beweging over op de ander met een veranderlijke snelheid, want de krukpen van de ene kruk die in de sleuf van de andere werkt, verandert voortdurend van afstand tot de as van de laatste."
});
