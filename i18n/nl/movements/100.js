M507.tr(100, {
  title: "Snelle terugslag met kruk",
  lede: "Een ronde kruk draait met gelijkmatige snelheid en zijn pen glijdt in een lange gleuf in een zwaaiende arm. De arm duwt een ram langzaam omlaag en trekt hem snel weer omhoog. Een vlakbankmachine snijdt tijdens de langzame slag en verspilt zo weinig mogelijk tijd op de terugweg.",
  alt: "Een krukschijf links onderaan met een rode pen die in de lange gleuf van een arm glijdt. De arm zwaait om een draaipunt rechts. Een schakel hangt aan het korte uiteinde van de arm en draagt een rechtopstaande ram. De ram glijdt tussen twee rails, boven een blok metaal.",
  parts: {
    crank: { name: "Kruk", note: "Een schijf met een korte arm. Hij draait met gelijkmatige snelheid en is het enige onderdeel dat wordt aangedreven." },
    pin: { name: "Krukpen", note: "De rode pen aan het eind van de krukarm. Hij glijdt langs de gleuf. Kijk hoe hij rondgaat, en hoe snel de ram beweegt terwijl hij aan elke kant is." },
    arm: { name: "Gleufarm", note: "Een lange arm met een gleuf. Hij zwaait om zijn draaipunt en wijst altijd naar de pen. De pen glijdt op en neer in de gleuf terwijl hij gaat." },
    link: { name: "Schakel", note: "Een staaf die het korte uiteinde van de arm met de ram verbindt." },
    ram: { name: "Ram", note: "Glijdt op en neer tussen twee rails. Het gereedschap aan het eind snijdt het blok eronder tijdens de langzame slag." }
  },
  controls: { r: { label: "Lengte van de kruk", presets: { "30": "Kort", "55": "Middel", "72": "Lang" } } },
  readouts: { x: "Ram", s: "Slag", v: "Snelheid" },
  how: [
    "De kruk draait met gelijkmatige snelheid rond. Zijn rode pen glijdt langs de gleuf en sleurt de arm heen en weer. Het korte uiteinde van de arm beweegt de ram via de schakel op en neer.",
    "De pen brengt het grootste deel van elke omwenteling door aan de verre kant van de kruk, weg van het draaipunt. Daar duurt het lang om de arm te laten zwaaien. Dit is de langzame snijslag. Slechts een kort deel van elke omwenteling zit aan de nabije kant. Daar zwaait de arm snel en veert de ram terug. De kruk verandert nooit van snelheid, alleen de arm.",
    "Een langere kruk laat de arm verder zwaaien en maakt de twee slagen ongelijker. Probeer Kort, dan Lang, en kijk hoe de snelheidsmeter tussen de twee slagen verandert."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown toont alleen de kruk, de gleufarm en het begin van een stang. De afmetingen, de achterplaat, de schakel, de ram, zijn rails en het blok metaal zijn verzonnen. De ram is rechtopstaand getekend zodat de schakel hem recht duwt. Een echte vlakbankmachine legt hem op zijn zij. De kortere en langere kruk zijn toegevoegd om te vergelijken.",
  values: { "Returning": "Terug", "Cutting": "Snijden" },
  text: "Krukbeweging met snelle terugslag, toepasbaar op vlakbankmachines."
});
