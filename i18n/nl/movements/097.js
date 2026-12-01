M507.tr(97, {
  title: "Hartvormige groefnok",
  lede: "Een hartvormige groef is in een draaiende schijf gesneden, en een pen aan een staaf loopt in de groef. De groef duwt de staaf naar buiten en trekt hem terug, in beide richtingen met één gelijkmatige snelheid. Een veer is niet nodig.",
  alt: "Een ronde schijf op een as met een hartvormig kanaal in de zijkant gesneden, met de punt van het hart links. Een kleine pen rijdt in het kanaal, bij de inham rechts. De pen zit aan het eind van een rechte staaf die naar rechts door twee geleiders loopt.",
  parts: {
    cam: { name: "Schijf met groef", note: "Een ronde schijf met een hartvormig kanaal in de zijkant. Het kanaal is het enige wat de staaf beweegt." },
    pin: { name: "Pen", note: "Een korte stift die in de groef past en erlangs glijdt. Kijk ernaar: hij gaat bij elke omwenteling één keer heen en terug." },
    bar: { name: "Staaf", note: "Glijdt recht door zijn geleiders. De pen neemt hem mee heen en terug." }
  },
  controls: { size: { label: "Grootte van het hart", options: { "40": "Klein", "68": "Middel", "90": "Groot" } } },
  readouts: { pos: "Plaats van de staaf", vel: "Snelheid van de staaf" },
  how: [
    "Kijk naar de pen. Hij begint rechts in de inham, waar de groef het dichtst bij het middelpunt ligt. Als de schijf draait, loopt de groef recht en gelijkmatig verder naar buiten. De wand duwt de pen, en de pen duwt de staaf. Een halve omwenteling later bereikt de punt van het hart de pen en staat de staaf zo ver uit als hij kan.",
    "Dan komt de groef even gelijkmatig weer naar binnen. Nu duwt de andere wand van de groef de pen terug en trekt de staaf naar huis. Een gewone nok heeft hiervoor een veer nodig, maar hier kan de pen de groef niet verlaten. De staaf beweegt de hele weg met dezelfde snelheid en keert alleen om aan elk uiteinde. De snelheidsmeter blijft hetzelfde, alleen het teken verandert.",
    "De vorm is hetzelfde hart als bij een gewone nok, met de groef langs het midden gesneden. Probeer Klein, Middel en Groot. Een groter hart geeft een langere duw, dus de staaf gaat sneller bij dezelfde draaisnelheid."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De pen, de staaf, de geleiders, de achterplaat en de as zijn verzonnen, en de diepte van de groef ook. De groef is zo gevormd dat het midden van de pen precies in een rechte lijn met gelijkmatige snelheid beweegt. De keuze van de grootte van het hart is toegevoegd om te laten zien hoe de duw verandert.",
  text: "Dit is een hartvormige nok, gelijk aan 96, maar met een groef."
});
