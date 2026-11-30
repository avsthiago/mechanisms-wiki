M507.tr(107, {
  title: "Groefnok, tweede vorm",
  lede: "Een groef kronkelt heen en weer rond de buitenkant van een draaiende trommel, als een slang. Een pen aan een glijdende stang zit in de groef. De stang glijdt bij elke omwenteling meerdere keren langs de trommel heen en weer, altijd met één gelijkmatige snelheid.",
  alt: "Een brede trommel op een horizontale as, van voren gezien. Een groef kronkelt over de zijkant in een rij scherpe zigzagbochten, van links naar rechts. Erboven glijdt een rechte stang door twee hangende geleiders, en een korte arm van de stang eindigt in een pen die in de groef bovenop de trommel zit.",
  parts: {
    drum: { name: "Trommel met kronkelgroef", note: "Een brede trommel die op zijn as draait. De kronkelende groef rond de buitenkant is het enige wat de stang beweegt." },
    pin: { name: "Pen", note: "Een korte stift die in de groef past. Kijk ernaar: hij glijdt bij elke omwenteling meerdere keren langs de trommel heen en terug." },
    rod: { name: "Glijdende stang", note: "Loopt door twee geleiders boven de trommel. De pen brengt hem heen en weer, van links naar rechts." }
  },
  controls: { stroke: { label: "Hoe ver de stang glijdt", options: { "10": "Kort", "16": "Middel", "22": "Lang" } } },
  readouts: { pos: "Plaats van de stang", vel: "Snelheid van de stang" },
  how: [
    "Kijk naar de pen. De trommel draait en de groef glijdt eronderdoor. Elk schuin stuk groef duwt de pen naar één kant, en de pen duwt de stang. Bij elke bocht van de groef staat de stang even stil en keert hij om.",
    "De groef heeft in één omwenteling meerdere bochten naar elke kant, dus de stang gaat meerdere keren naar rechts en weer naar links terwijl de trommel één keer draait. Elk stuk is onder dezelfde hoek gesneden. De stang beweegt dus met één gelijkmatige snelheid, en de snelheidsmeter verandert alleen van teken.",
    "Niets trekt de stang terug, omdat de pen de groef niet kan verlaten. Probeer Kort, Middel en Lang. Bij een langere slag hoort een steilere groef, dus de stang gaat sneller bij dezelfde draaisnelheid."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De pen, de arm, de stang, de twee geleiders, het plafond, de steunen van de as en het voetstuk zijn verzonnen. De diepte en breedte van de groef en het aantal bochten ook. Brown tekent de bochten als zachte bogen, en dat zijn ze hier ook. Tussen de bochten is de groef zo gesneden dat de pen met gelijkmatige snelheid beweegt. De keuze van de slag is toegevoegd om te laten zien hoe de snelheid verandert.",
  text: "Gelijkmatige heen-en-weergaande rechtlijnige beweging, voortgebracht door de draaiende beweging van gegroefde nokken."
});
