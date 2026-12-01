M507.tr(158, {
  title: "Trapper en schijf",
  lede: "Een voetplank, de trapper, wordt omlaag gedrukt en weer losgelaten. Een stang verbindt hem met een pen op een zware schijf, en de pen sleept de schijf rond en rond. Een voet die alleen op en neer gaat kan zo een wiel laten draaien, zoals bij een oude naaimachine of een pottenbakkersschijf.",
  alt: "Een grote ronde schijf op een as, gedragen door een paal erachter. Een pen bij de rand van de schijf draagt een dunne stang die schuin omlaag loopt naar een lange plank. De plank is rechts aan een blok scharnierend vastgemaakt en het vrije uiteinde steekt naar links uit.",
  parts: {
    treadle: { name: "Trapper", note: "Een lange plank met een scharnier aan het rechteruiteinde. De voet drukt op het vrije uiteinde links, dus de plank zwaait op en neer." },
    rod: { name: "Drijfstang", note: "Een dunne staaf van de trapper naar de pen op de schijf. Hij helt de ene kant op en dan de andere kant op als de schijf draait." },
    pin: { name: "Krukpen", note: "De pen op het vlak van de schijf. Hij gaat rond in een cirkel. Kijk ernaar." },
    disc: { name: "Schijf", note: "Een zware ronde plaat op een as. De donkere streep laat zien hoe ver hij is gedraaid. Door zijn gewicht blijft hij bewegen op de twee momenten dat de stang hem niet kan draaien." }
  },
  controls: { r: { label: "Afstand van de pen tot het midden", presets: { 30: "Dichtbij", 45: "Gemiddeld", 75: "Ver", 106: "Het verst" } } },
  readouts: { t: "Trapper", s: "Zwaai", n: "Schijf" },
  how: [
    "De pen gaat rond in een cirkel. De stang trekt het uiteinde van de trapper omhoog en duwt het omlaag, dus de plank wiebelt op zijn scharnier. Een omwenteling van de schijf geeft een slag omlaag en een slag omhoog.",
    "Bovenaan en onderaan elke slag wijst de stang recht naar het midden van de schijf. Dan kan duwen langs de stang de schijf niet draaien, dus het eigen gewicht van de schijf draagt hem erlangs. Daarom is de schijf zwaar.",
    "Probeer dichtbij, dan gemiddeld, dan ver. Een pen vlak bij het midden laat de trapper maar een beetje zwaaien. Een pen ver weg laat hem veel zwaaien. Kijk naar de waarde van de zwaai."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. In het model draait de snelheidsregeling de schijf en volgt de trapper, wat dezelfde beweging geeft als een voet die de trapper aandrijft. Een echte voet heeft het gewicht van de schijf nodig om de twee dode punten te passeren. De paal, de as, de basis, het scharnierblok, de pennen en alle afmetingen zijn verzonnen.",
  values: { " turns": " omwentelingen" },
  text: "Heen-en-weergaande kromlijnige beweging van de trapper geeft een cirkelvormige beweging aan de schijf. In plaats van de schijf kan een kruk worden gebruikt."
});
