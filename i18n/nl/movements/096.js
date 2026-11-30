M507.tr(96, {
  title: "Hartvormige nok",
  lede: "Een hartvormige plaat draait met gelijkmatige snelheid. Een rol rust op de rand en duwt een staaf naar buiten, en laat hem dan weer terugkomen. De staaf beweegt in elke richting met één gelijkmatige snelheid.",
  alt: "Een platte hartvormige plaat op een as, met de punt links en een inham rechts. Lichte stippellijnen en cirkels bedekken de plaat. Een klein wiel aan het eind van een rechte staaf rust in de inham. De staaf loopt naar rechts door twee geleiders en een veer trekt hem terug.",
  parts: {
    cam: { name: "Hartvormige nok", note: "Een platte plaat in de vorm van een hart, die om zijn middelpunt draait. Alleen zijn rand raakt de rol." },
    roller: { name: "Rol", note: "Een klein wiel aan het eind van de staaf. Het rolt langs de rand van de nok. Kijk ernaar: het gaat bij elke omwenteling één keer heen en terug." },
    bar: { name: "Staaf", note: "Glijdt recht door zijn geleiders. Hij gaat heen en weer terwijl de rol de nok volgt." },
    spring: { name: "Veer", note: "Trekt de staaf terug, zodat de rol altijd op de rand van de nok blijft." }
  },
  controls: { size: { label: "Grootte van het hart", options: { "40": "Klein", "68": "Middel", "90": "Groot" } } },
  readouts: { pos: "Plaats van de staaf", vel: "Snelheid van de staaf" },
  how: [
    "Kijk naar de rol. Hij begint rechts in de inham, waar de rand het dichtst bij het middelpunt ligt. Als de nok draait, loopt de rand recht en gelijkmatig verder naar buiten, dus de rol wordt naar buiten geduwd. Een halve omwenteling later bereikt de punt van het hart de rol en staat de staaf zo ver uit als hij kan.",
    "Dan komt de rand even gelijkmatig weer naar binnen, en de veer trekt de staaf terug. Heen en terug duren elk een halve omwenteling, dus de staaf beweegt de hele weg met dezelfde snelheid. Hij keert alleen om aan elk uiteinde. De snelheidsmeter blijft hetzelfde, alleen het teken verandert.",
    "De lichte lijnen laten zien hoe Brown de kromme tekent. De duw is in gelijke stappen verdeeld, met een cirkel voor elke stap. Een halve omwenteling is in evenveel gelijke stappen verdeeld, met een lijn voor elke stap. De kromme loopt door de kruispunten. Probeer Klein, Middel en Groot. Een groter hart geeft een langere duw, dus de staaf gaat sneller bij dezelfde draaisnelheid."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De rol, de staaf, de geleiders, de achterplaat en de as zijn verzonnen. Brown zegt niet wat de rol op de nok houdt, dus er is een veer toegevoegd. De rand van de nok is zo gevormd dat het midden van de rol precies in een rechte lijn met gelijkmatige snelheid beweegt. De lichte lijnen draaien met de nok mee. De keuze van de grootte van het hart is toegevoegd om te laten zien hoe de duw verandert.",
  text: "Een hartvormige nok. Door de draaiing van de hartvormige nok wordt een gelijkmatige verschuivende beweging aan de horizontale staaf gegeven. De stippellijnen tonen de wijze waarop de kromme wordt uitgezet. De lengte van de verschuiving wordt in een willekeurig aantal delen verdeeld, en vanuit het middelpunt worden door deze punten een reeks concentrische cirkels getrokken. De buitenste cirkel wordt dan in tweemaal zoveel delen verdeeld, en er worden lijnen naar het middelpunt getrokken. De kromme wordt dan getrokken door de snijpunten van de concentrische cirkels en de stralende lijnen."
});
