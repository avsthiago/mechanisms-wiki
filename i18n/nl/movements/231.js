M507.tr(231, {
  title: "Sleepschakel",
  lede: "Twee krukken op aparte assen zijn door een schakel verbonden. Als de ene as draait, sleept de schakel de andere kruk helemaal met zich mee. De tweede as draait sneller en langzamer dan de eerste.",
  alt: "Twee evenwijdige assen naast elkaar maar niet op één lijn. Elk draagt een kruk, en een lange schakel verbindt de uiteinden van de twee krukken.",
  parts: {
    drive: { name: "Aandrijfkruk", note: "Vast aan de eerste as, die met een vaste snelheid draait." },
    link: { name: "Schakel", note: "Een staaf die de uiteinden van de twee krukken verbindt. Hij trekt de tweede kruk rond." },
    driven: { name: "Aangedreven kruk", note: "Vast aan de tweede as. Hij draait helemaal rond, maar niet met een vaste snelheid." },
    pin: { name: "Pennen", note: "Houden de schakel aan de krukken vast. Kijk hoe ze rondgaan." }
  },
  controls: { gap: { label: "Afstand tussen de assen", unit: " mm", presets: { 0: "Geen", 15: "Klein", 25: "Middel", 40: "Groot" } } },
  readouts: { in: "Aandrijving", out: "Aangedreven" },
  how: [
    "Draai de eerste as en kijk naar de schakel. Hij zit vast aan het uiteinde van elke kruk, dus als de ene pen rondgaat, moet de andere pen volgen. De tweede kruk wordt meegesleept, elke keer een hele omwenteling.",
    "De twee assen liggen naast elkaar, niet op één lijn. Dus trekt de schakel de tweede kruk onder een veranderende hoek. Als de trek bijna langs de kruk loopt, draait hij langzaam. Als de trek zijwaarts is, draait hij snel. De aanduiding Aangedreven gaat op en neer terwijl de aanduiding Aandrijving gelijk blijft.",
    "Probeer de afstandsregelaar. Zonder afstand liggen de assen op één lijn en draaien ze even snel. Hoe groter de afstand, hoe meer de tweede as versnelt en vertraagt."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown tekent de assen in de lucht, dus er zijn geen lagers getekend. De krukken en de schakel liggen in aparte platte lagen zodat ze elkaar passeren, en de pennen zijn lang gemaakt om ze te verbinden. Alle lengtes zijn verzonnen, zo gekozen dat beide krukken helemaal rond kunnen. Brown toont één vaste afstand, en de regelaar is toegevoegd.",
  text: "Sleepschakelbeweging. Draaiende beweging wordt van de ene kruk op de andere overgebracht."
});
