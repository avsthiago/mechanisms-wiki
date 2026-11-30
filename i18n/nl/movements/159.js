M507.tr(159, {
  title: "Trapper, koord en katrol",
  lede: "Een voetplank, de trapper, wordt omlaag gedrukt. Een koord trekt aan een pen op een grote schijf en laat hem draaien. Een koord kan alleen trekken, dus het gewicht van de schijf draagt hem verder terwijl de trapper weer omhoog komt.",
  alt: "Een grote schijf op een onderstel links heeft een pen bij de rand. Een koord loopt van de pen omhoog en over een klein wiel, en dan recht omlaag naar een lange trapperplank die rechts scharniert op een onderstel.",
  parts: {
    treadle: { name: "Trapper", note: "Een lange plank met een scharnier aan het rechteruiteinde. Een voet drukt het vrije uiteinde omlaag. Het koord zit vast bij het midden." },
    cord: { name: "Koord", note: "Een koord, vastgebonden aan de trapper en aan de pen. Het kan trekken maar niet duwen. Kijk hoe het rode merkteken er langs glijdt." },
    wheel: { name: "Klein wiel", note: "Het buigt de weg van het koord van op en neer naar langs de schijf. Het draait mee met het koord, dus het koord schuurt niet." },
    disc: { name: "Schijf", note: "Het grote wiel dat wordt rondgedraaid. Zijn gewicht houdt hem in beweging als het koord niet trekt." },
    peg: { name: "Krukpen", note: "Een korte pen op de schijf waaraan het koord vastzit. Kijk hoe hij rondgaat in een cirkel." }
  },
  controls: { pin: { label: "Afstand van de krukpen tot het midden", unit: "% van de straal", presets: { 20: "Dichtbij de naaf", 35: "Gemiddeld", 50: "Dichtbij de rand" } } },
  speed: { label: "Snelheid van de schijf", unit: " tpm" },
  readouts: { drop: "Trapper", cord: "Koord" },
  how: [
    "Druk de trapper omlaag. Het stuk koord tussen de trapper en het kleine wiel wordt langer. Het koord aan de andere kant wordt dus naar binnen getrokken en trekt de pen omhoog en rond. Het rode merkteken glijdt langs het koord terwijl het beweegt.",
    "Een koord kan trekken maar niet duwen. Als de pen voorbij het punt is dat het dichtst bij het kleine wiel ligt, kan het koord niet meer trekken. Het gewicht van de schijf houdt hem draaiende. De trapper komt omhoog en het koord wordt slap en hangt door. Als de pen weer rondkomt, spant het koord zich en begint de volgende slag.",
    "Probeer de pen dichtbij de naaf, dan dichtbij de rand. Dichtbij de rand gaat de pen in een grotere cirkel. De trapper moet dan veel verder omlaag om hem rond te trekken."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De onderstellen, de basis en de hoge paal die het kleine wiel vasthoudt zijn verzonnen. De pen zit dichter bij de naaf dan in de tekening, zodat de trapper niet zo laag hoeft. De schijf draait met een gelijkmatige snelheid, zoals een zwaar wiel zou doen, en de trapper volgt hem. De afmetingen en de mate van doorhangen zijn verzonnen.",
  values: { "Slack": "Slap", "Taut": "Gespannen" },
  text: "Een wijziging van 158, waarbij een koord en katrol in de plaats komen van de drijfstang."
});
