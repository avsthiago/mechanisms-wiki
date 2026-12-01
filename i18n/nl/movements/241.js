M507.tr(241, {
  title: "Wiel met één tand als aandrijving",
  lede: "Een klein wiel met één haaktand draait de hele tijd. Elke omwenteling pakt de tand het grote wiel en duwt het één tand verder. Daarna houdt een gebogen veerarm het grote wiel tegen, zodat het niet terugschiet.",
  alt: "Een groot wiel met schuine zaagtanden draait op een as in het midden. Linksonder draait erachter een klein rond wiel, met één rode haaktand die in een opening tussen de tanden reikt. Linksboven rust een gebogen groene arm op een pen met zijn punt in een andere opening.",
  parts: {
    drive: { name: "Wiel met één tand", note: "Een klein rond wiel dat de hele tijd draait. Het draagt één haaktand. Kijk hoe de rode tand elke omwenteling in een opening van het grote wiel gaat." },
    driven: { name: "Groot wiel", note: "Een wiel met schuine zaagtanden. Bij elke duw gaat het één tand verder en blijft dan stilstaan. De donkere streep laat zien hoe ver het is gedraaid." },
    spring: { name: "Veerarm", note: "Een gebogen arm op een pen, tegen de tanden gedrukt. Zijn punt glijdt over elke schuine tand omhoog en valt in de volgende opening. Hij zorgt dat het grote wiel niet terugdraait." }
  },
  controls: { n: { label: "Tanden op het kleine wiel", options: { "1": "1", "2": "2", "3": "3" } } },
  readouts: { in: "Klein wiel", out: "Groot wiel" },
  how: [
    "Het kleine wiel draait de hele tijd. Elke omwenteling zwaait de haaktand in een opening tussen twee tanden van het grote wiel. Hij drukt op de steile kant van een tand en duwt het grote wiel rond. Daarna zwaait hij weer uit de opening.",
    "De rest van de omwenteling duwt niets tegen het grote wiel, dus staat het stil. De veerarm houdt het daar vast. Terwijl het wiel beweegt, glijdt de punt van de arm over een schuine tand omhoog en valt in de volgende opening. Nu zit de steile kant van een tand voor de punt, en het wiel kan niet terug.",
    "Elke tand op het kleine wiel zet het grote wiel één tand verder. Probeer 1 tand en tel de stappen in één omwenteling van het kleine wiel. Probeer dan 3 en tel opnieuw."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De plaat en de voet achter de wielen, de pennen en de dikte van de onderdelen zijn verzonnen. De maten, het aantal tanden en de vormen van de haaktand en de veerarm zijn van de tekening overgenomen. Brown zegt niet wat het kleine wiel laat draaien, dus hier draait het gewoon. De veerarm is getekend als een stijve arm die om zijn pen zwaait en op de tanden rust. Een echte veer zou buigen. De keuze voor 2 of 3 tanden op het kleine wiel is toegevoegd om te vergelijken.",
  values: { " turns": " omwentelingen", " tooth": " tand", " teeth": " tanden" },
  text: "Onderbroken cirkelvormige beweging wordt aan het wiel A meegedeeld door de voortdurende cirkelvormige beweging van het kleinere wiel met één tand."
});
