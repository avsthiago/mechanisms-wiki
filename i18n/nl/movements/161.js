M507.tr(161, {
  title: "Centrifugaalregulateur",
  lede: "Een draaiende, opstaande as draagt twee zware ballen aan armen. Hoe sneller hij draait, hoe verder de ballen naar buiten vliegen en hoe hoger de huls eronder stijgt. De huls beweegt een hefboom die de stoomklep een beetje dichtdoet, zodat de machine een gelijkmatige snelheid houdt.",
  alt: "Een waterpas liggende as met bovenaan een kegeltandwiel laat een opstaande spil draaien. Twee armen hangen aan de top van de spil, elk met een zware bal. Twee schakels verbinden de armen met een huls op de spil. Een hefboom onder de huls reikt naar links en tilt een ronde plaat voor een pijpopening.",
  parts: {
    drive: { name: "Tandwielen en spil", note: "De machine draait de waterpas liggende as. Twee kegeltandwielen geven de draaiing door aan de opstaande spil." },
    arms: { name: "Armen en schakels", note: "De armen hangen aan de top van de spil. De schakels verbinden de armen met de huls eronder." },
    balls: { name: "Ballen", note: "Zware ballen aan de armen. Kijk hoe ze naar buiten zwaaien als de snelheid stijgt." },
    sleeve: { name: "Huls en hefboom", note: "De huls schuift omhoog langs de spil als de ballen naar buiten vliegen. Hij tilt een hefboom die niet draait." },
    valve: { name: "Klep", note: "Een ronde plaat schuift voor de stoompijp. Hoe hoger hij gaat, hoe minder stoom er doorheen komt." }
  },
  controls: { load: { label: "Gewicht van de huls", options: { light: "Licht", mid: "Gemiddeld", heavy: "Zwaar" } } },
  readouts: { ang: "Hoek van de armen", lift: "Huls omhoog", open: "Klep open" },
  speed: { label: "Snelheid van de machine", unit: " tpm" },
  how: [
    "De machine draait een waterpas liggende as. Twee kegeltandwielen laten de opstaande spil draaien. De ballen draaien mee. Draaiende dingen proberen naar buiten te vliegen, dus de ballen zwaaien weg van de spil en trekken de armen omhoog.",
    "De schakels verbinden de armen met een huls die over de spil schuift. Als de ballen naar buiten zwaaien, stijgt de huls. Een hefboom eronder tilt een ronde plaat voor de stoompijp. Er komt minder stoom bij de machine, dus hij gaat langzamer. Als hij langzamer gaat, zakken de ballen, valt de plaat en stroomt er meer stoom.",
    "Schuif de snelheidsregelaar van langzaam naar snel en kijk naar de hoek van de armen en de klep. Probeer dan een zware huls. Die houdt de ballen omlaag, dus ze hebben meer snelheid nodig om te stijgen."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown laat de kegeltandwielen van voren zien, met de getande kant naar de kijker. Hier is de getande kant weggedraaid zodat je de tandwielen kunt zien ingrijpen. Het onderstel, de muur, de lagers, de hefboom op zijn paal, de schakel naar de huls, de pijp en de ronde plaat zijn verzonnen. Het gewicht van de ballen, de lengte van de armen en de zwaartekracht zijn zo gekozen dat het er goed uitziet. De keuzes voor het gewicht van de huls zijn toegevoegd om te vergelijken.",
  values: {},
  text: "Centrifugaalregulateur voor stoommachines. De middelste spil met de daaraan bevestigde armen en ballen wordt door de machine aangedreven via de kegeltandwielen bovenaan, en de ballen vliegen door de middelpuntvliedende kracht van het midden af naar buiten. Als de snelheid van de machine toeneemt, vliegen de ballen verder van het midden af, en tillen zo de geleider onderaan op en verkleinen daardoor de opening van de regelklep die met die geleider is verbonden. Een afname van de snelheid heeft het tegenovergestelde effect."
});
