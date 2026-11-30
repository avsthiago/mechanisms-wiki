M507.tr(156, {
  title: "Krukpen in de gleuf van een hoekhefboom",
  lede: "Een ronde schijf draait met een gelijkmatige snelheid. Een pen op de schijf glijdt in een lange gleuf in een hefboom met een knik, de hoekhefboom. De hefboom schommelt heen en weer en beweegt een stang op en neer. Een draaiende beweging wordt zo een rechte duw en trek die niet gelijkmatig is.",
  alt: "Een grote schijf met een rode pen bij de rand. De pen zit in een lange gleuf in een hoekhefboom die draait om een draaipunt onder de schijf. De korte arm van de hefboom wijst naar rechts. Een schakel verbindt hem met een stang die op en neer schuift tussen twee rails.",
  parts: {
    disc: { name: "Schijf", note: "Een ronde schijf die gelijkmatig draait. Het is het enige onderdeel dat wordt aangedreven." },
    pin: { name: "Krukpen", note: "De rode pen op de schijf. Kijk hoe hij langs de gleuf glijdt als de schijf draait." },
    lever: { name: "Hoekhefboom", note: "Een hefboom met een knik, met een lange arm met gleuf en een korte arm. Hij draait om een vast draaipunt op de knik." },
    link: { name: "Schakel", note: "Een korte staaf die het uiteinde van de korte arm met de stang verbindt." },
    rod: { name: "Stang", note: "Schuift op en neer tussen twee rails. Hij beweegt snel in sommige delen van de draaiing en langzaam in andere." }
  },
  controls: { r: { label: "Afstand van de pen tot het midden", presets: { 30: "Dichtbij", 61: "Midden", 75: "Ver" } } },
  readouts: { x: "Stang", v: "Snelheid", d: "Pen tot draaipunt" },
  how: [
    "De schijf draait rond en rond. De rode pen glijdt op en neer in de gleuf. De pen duwt de arm met de gleuf eerst naar de ene kant en dan naar de andere, dus de hefboom schommelt om zijn draaipunt. De korte arm beweegt de stang op en neer via de schakel.",
    "De pen zit aan het ene uiteinde van de gleuf dicht bij het draaipunt en aan het andere uiteinde ver ervan. Als hij ver weg is, zwaait een kleine draaiing van de schijf de arm maar een beetje, dus de stang is langzaam. Als hij dichtbij is, zwaait dezelfde draaiing de arm veel, dus de stang is snel. De schijf verandert nooit van snelheid. De stang wel.",
    "Zet de pen dichter bij het midden en de hefboom schommelt minder. Probeer dichtbij, dan ver en kijk naar de snelheid."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Het draaipunt, de achterplaat, de basis, de schakel en de rails voor de stang zijn verzonnen. Brown tekent de stang direct aan het uiteinde van de korte arm vast. Hier is een korte schakel toegevoegd, omdat het uiteinde van de arm een boog beschrijft en de stang alleen recht kan gaan. De afstanden van de pen zijn toegevoegd om te vergelijken.",
  values: {},
  text: "De draaiing van de schijf met de krukpen geeft een heen-en-weergaande beweging aan de drijfstang, en de gleuf laat de stang aan het einde van elke slag stilstaan. Het is gebruikt in een steenpers, waarin de drijfstang een mal heen en weer trekt en aan het einde van elke slag laat rusten, zodat de klei erin kan worden gelegd en de steen eruit kan worden gehaald."
});
