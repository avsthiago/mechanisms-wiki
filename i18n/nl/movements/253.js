M507.tr(253, {
  title: "Middelpuntvliedende veiligheidshaken",
  lede: "Een veiligheidsvergrendeling voor de trommel die een mijntouw opwindt. Als de trommel ooit te snel draait, vliegen er haken uit die achter vaste pennen grijpen. De trommel stopt voordat de last de schacht in kan storten.",
  alt: "Een grote ronde plaat met drie ronde pennen. Ervoor draait een trommel met een kleinere schijf met drie lange haken op pennen. Een touw loopt over de trommel en hangt aan beide kanten omlaag.",
  parts: {
    drum: { name: "Trommel en schijf", note: "Het touw is op de trommel gewonden. De schijf erachter draait met de trommel mee en draagt de haken." },
    hooks: { name: "Haken", note: "Drie haken op pennen dicht bij het midden van de schijf. Veren houden ze ingeklapt. Kijk hoe ze naar buiten zwaaien als de trommel te snel draait." },
    springs: { name: "Veren", note: "Elke veer trekt zijn haak tegen een kleine stop aan. Een snellere trommel slingert de haak harder naar buiten en boven een bepaalde snelheid verliest de veer." },
    frame: { name: "Frame en pennen", note: "Een plaat die aan de zijkant van de mijnschacht vastzit, met drie sterke pennen. Een haak die naar buiten vliegt, grijpt achter een van hen." },
    rope: { name: "Touw", note: "Loopt over de trommel en de schacht in. De rode merktekens laten zien welke kant het op loopt." }
  },
  controls: { run: { label: "Trommel", options: { safe: "Normale snelheid", fast: "Op hol geslagen" } } },
  readouts: { w: "Trommel", h: "Haken" },
  how: [
    "De trommel windt het touw dat een kooi of een lading erts laat zakken. Bij normale snelheid blijven de haken tegen de schijf ingeklapt. Hun punten gaan binnen de pennen langs, dus niets raakt elkaar.",
    "Elke haak wordt door een veer naar binnen getrokken. Terwijl de trommel draait, wordt de haak ook naar buiten geslingerd, zoals een steen aan een touw. Die kracht naar buiten groeit snel: bij dubbele snelheid is ze vier keer zo sterk. Boven een bepaalde snelheid wint ze van de veer en zwaait de haak naar buiten.",
    "Een haak die uit is, reikt voorbij de pennen. De volgende pen die hij tegenkomt komt in de kromming van de haak terecht en de trommel staat meteen stil. Probeer normale snelheid, dan op hol geslagen, en kijk welke haak grijpt."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown laat de haken naar buiten gezwaaid zien; de ingeklapte stand, de veren en de kleine stops zijn toegevoegd om te laten zien hoe ze bij normale snelheid naar binnen worden gehouden. De touwuiteinden, de maten en de snelheden zijn verzonnen. Brown zegt ook dat de trommel een eigen veer zou moeten hebben om de schok bij het stoppen te verzachten; die is weggelaten, dus hier stopt hij meteen.",
  values: { " rpm": " tpm", "caught": "gegrepen", "freeing": "komt los", "held in": "ingehouden", "folding in": "klapt in", "flying out": "vliegt uit" },
  text: "Middelpuntvliedende veiligheidshaken, om ongelukken te voorkomen bij het breken van de machines waarmee werklieden, erts enzovoort in mijnen worden opgehaald en neergelaten. A is een raamwerk dat aan de zijkant van de schacht van de mijn is bevestigd en waaraan vaste pennen D zijn aangebracht. De trommel waarop het touw is gewonden heeft een flens B, waaraan de veiligheidshaken zijn bevestigd. Als de trommel een gevaarlijk snelle beweging krijgt, vliegen de haken door middelpuntvliedende kracht naar buiten en grijpen de een of de ander of alle drie achter de pennen D, waardoor de trommel wordt tegengehouden en de daling van alles wat aan het touw hangt wordt gestopt. De trommel moet bovendien een veer hebben, anders zou de schok door het plotselinge stoppen van het touw erger gevolgen kunnen hebben dan de snelle beweging."
});
