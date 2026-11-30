M507.tr(106, {
  title: "Groefnok, eerste vorm",
  lede: "Een groef loopt rond de buitenkant van een draaiende trommel, schuin van de ene kant naar de andere en weer terug. Een pen aan een glijdende stang zit in de groef. De stang glijdt langs de trommel heen en weer met één gelijkmatige snelheid in elke richting, één keer per omwenteling.",
  alt: "Een brede trommel op een horizontale as, van voren gezien. Een gladde groef kromt als een zachte S rond de zijkant. Erboven glijdt een rechte stang door twee hangende geleiders, en een korte arm van de stang eindigt in een pen die in de groef bovenop de trommel zit.",
  parts: {
    drum: { name: "Trommel met groef", note: "Een brede trommel die op zijn as draait. De groef rond de buitenkant is het enige wat de stang beweegt." },
    pin: { name: "Pen", note: "Een korte stift die in de groef past. Kijk ernaar: hij glijdt bij elke omwenteling langs de trommel heen en terug." },
    rod: { name: "Glijdende stang", note: "Loopt door twee geleiders boven de trommel. De pen brengt hem heen en weer, van links naar rechts." }
  },
  controls: { stroke: { label: "Hoe ver de stang glijdt", options: { "12": "Kort", "20": "Middel", "30": "Lang" } } },
  readouts: { pos: "Plaats van de stang", vel: "Snelheid van de stang" },
  how: [
    "Kijk naar de pen. De trommel draait en de groef glijdt eronderdoor. De groef helt naar één kant, dus zijn wand duwt de pen zijwaarts. De pen duwt de stang. Na een halve omwenteling helt de groef zo ver als hij kan en staat de stang aan het verre uiteinde.",
    "Dan helt de groef weer de andere kant op, en de andere wand duwt de pen terug. De groef is zo gesneden dat de stang per seconde draaien dezelfde afstand aflegt. De snelheidsmeter blijft de hele weg hetzelfde, alleen het teken verandert. Hij zakt maar even bij elk uiteinde, waar de stang omkeert.",
    "Een veer is niet nodig, omdat de pen de groef niet kan verlaten. Probeer Kort, Middel en Lang. Bij een langere slag moet de stang sneller gaan om hem in dezelfde omwenteling af te leggen."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De pen, de arm, de stang, de twee geleiders, het plafond, de steunen van de as en het voetstuk zijn verzonnen. De diepte en breedte van de groef ook. De groef is zo gevormd dat de pen met gelijkmatige snelheid beweegt, behalve een korte, zachte bocht aan elk uiteinde. De keuze van de slag is toegevoegd om te laten zien hoe de snelheid verandert.",
  text: "Gelijkmatige heen-en-weergaande rechtlijnige beweging, voortgebracht door de draaiende beweging van gegroefde nokken."
});
