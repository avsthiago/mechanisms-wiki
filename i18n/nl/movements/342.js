M507.tr(342, {
  title: "Atmosferische balansmachine",
  lede: "Een oude pompmachine die werkt door een vacuüm te maken. Stoom vult de cilinder, dan verandert een spuitstraal koud water hem weer in water en blijft er bijna niets over. De lucht buiten duwt de zuiger omlaag en de balans tilt de zware pompstang aan het andere uiteinde op.",
  alt: "Een lange houten balans schommelt op een draaipunt bovenop een muur. Aan het linkeruiteinde hangt een gebogen ijzeren kop met sleuven onder de balans, vastgehouden door twee gekruiste trekstangen vanaf een paal boven het draaipunt. Het rechteruiteinde heeft een eenvoudiger gebogen kop. Een ketting hangt van de linkerkop naar een zuiger in een cilinder met open bovenkant. Een ketting hangt van de rechterkop naar een zware pompstang die omlaag in een pomp gaat.",
  parts: {
    beam: { name: "Balans en boogkoppen", note: "Een lange balans die schommelt op een draaipunt op de muur. De gebogen randen van de koppen aan zijn uiteinden zijn delen van één cirkel om het draaipunt. Twee gekruiste trekstangen en een paal boven het draaipunt houden de linkerkop stijf." },
    chains: { name: "Kettingen", note: "Elke ketting zit vast aan de top van een boogkop en ligt langs zijn boog. Kijk hoe de rode schakel op en af de boog rolt." },
    piston: { name: "Zuiger", note: "Glijdt in de cilinder, die bovenaan open is. De lucht erboven drukt er de hele tijd op." },
    pump: { name: "Pompstang en gewicht", note: "Een zware stang die de pomp diep in de mijn bedient. Zijn gewicht trekt de zuiger weer omhoog." },
    steam: { name: "Stoom", note: "Vult de cilinder onder de zuiger. Hij is bleek als er weinig van over is." }
  },
  controls: { spray: { label: "Spuitstraal koud water", options: { on: "Aan", off: "Uit" } } },
  speed: { label: "Snelheid", unit: " slagen per min" },
  readouts: { ph: "Fase", p: "Onder de zuiger", n: "Slagen" },
  closed: "Cilinders",
  keep: ["kPa"],
  values: { "Steam in": "Stoom erin", "No spray": "Geen spuitstraal", "Air pushes": "Lucht duwt", "Cold spray": "Koude spuitstraal" },
  how: [
    "Eerst komt stoom met ongeveer dezelfde druk als de lucht onder de zuiger. Nu duwt de lucht van boven op de zuiger en de stoom van onderen, dus ze heffen elkaar op. De zware pompstang zakt en trekt de zuiger omhoog.",
    "Dan wordt een spuitstraal koud water de cilinder in geschoten. De stoom verandert weer in een paar druppels water en er blijft bijna niets onder de zuiger over. De lucht erboven drukt nog steeds omlaag, dus die duwt de zuiger hard omlaag. De balans schommelt en tilt de zware pompstang op, en de pomp haalt water uit de mijn omhoog.",
    "De gebogen koppen houden beide kettingen recht omlaag hangen, dus de stangen gaan recht omhoog en omlaag. Kijk naar de aanwijzing onder de zuiger. Zet dan de spuitstraal koud water uit en kijk wat er gebeurt. Kies Gesloten om de cilinder en de pomp te zien zoals ze er van buiten uitzien."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown toont alleen het cilinderuiteinde van de balans, met zijn kop met sleuven, paal en trekstangen. Het andere uiteinde, de muur en de lagers, de pomp, het gewicht, de leidingen, de vloer en alle afmetingen zijn verzonnen, en de krachten die het tempo bepalen ook. De stoomklep en de waterafvoer zijn weggelaten. De cilinder is doorzichtig getekend zodat je de zuiger en de stoom ziet.",
  text: "Ouderwetse enkelwerkende balanspompmachine volgens het atmosferische principe, met een kettingverbinding tussen de zuigerstang en een segment aan het uiteinde van de balans. De cilinder is bovenaan open. Stoom met zeer lage druk wordt onder de zuiger toegelaten en het gewicht van de pompstang enzovoort aan het andere uiteinde van de balans helpt de zuiger op te tillen. De stoom wordt dan door inspuiting gecondenseerd en zo ontstaat onder de zuiger een vacuüm. De zuiger wordt dan door de atmosferische druk omlaag geduwd, waardoor de pompstang omhoog wordt getrokken."
});
