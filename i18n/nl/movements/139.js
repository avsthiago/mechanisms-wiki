M507.tr(139, {
  title: "Schuivende binnenste tandheugel",
  lede: "Een klein tandwiel draait gelijkmatig de ene kant op, maar het frame eromheen schuift naar rechts en dan terug naar links. Het wiel loopt langs de onderste rij tanden, om het eind van de getande ring heen en terug langs de bovenste rij. Zo wordt een gelijkmatige draaiing een duw heen en weer.",
  alt: "Een hoog rechthoekig frame op twee kleine wieltjes, met aan elke kant een stang. Erin hangt een ovale ring met tanden langs zijn hele binnenrand. Een klein tandwiel in het midden van de ring grijpt in de tanden langs de onderkant. Zijn as gaat naar achteren naar een plaat.",
  parts: {
    pinion: { name: "Rondsel", note: "Het kleine tandwiel, het rondsel. Het draait de hele tijd dezelfde kant op. Kijk naar de rode streep om zijn omwentelingen te tellen." },
    ring: { name: "Getande ring", note: "Een ovale ring met tanden langs zijn hele binnenkant. Hij kan binnen het frame op en neer schuiven, maar niet zijwaarts." },
    frame: { name: "Frame", note: "De doos die de ring vasthoudt. Het rolt op twee wieltjes en een stang uit elke kant houdt het langs een rechte lijn. Dit is het onderdeel dat heen en weer gaat." }
  },
  controls: { dir: { label: "Rondsel draait", options: { cw: "Met de klok mee", ccw: "Tegen de klok in" } } },
  readouts: { turns: "Rondsel", pos: "Frame", slide: "Ring" },
  how: [
    "Het kleine tandwiel, het rondsel, draait gelijkmatig. Het rondsel blijft op één plek. Het grijpt in de tanden langs de onderkant van de ring. De onderkant van een tandwiel dat met de klok mee draait, beweegt naar links, dus het duwt de ring en het frame naar links.",
    "Aan het eind van de ring rolt het rondsel om het gebogen uiteinde heen. De ring schuift omhoog in het frame, zodat het rondsel bij de bovenste rij komt. De bovenkant van een tandwiel dat met de klok mee draait, beweegt naar rechts, dus nu gaat het frame naar rechts. Het rondsel verandert nooit van richting, maar het frame gaat weg en komt terug.",
    "Probeer Met de klok mee, dan Tegen de klok in. Kijk welke kant het frame op gaat terwijl het rondsel op de onderste rij zit."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De plaat erachter, de voet, de palen, de maten en het aantal tanden zijn verzonnen. Brown tekent ook twee kleine hefbomen en een staaf over de bovenkant van het frame. Die zijn weggelaten, omdat hier de tanden alleen de ring op en neer geleiden. Het frame is hoger dan in de tekening, zodat de ring ruimte heeft om te schuiven. De tanden om de gebogen uiteinden zijn gelijkmatig over de lus verdeeld, dus ze grijpen goed in elkaar maar zijn geen exacte tandwieltanden.",
  values: { " turns": " keer" },
  text: "De binnenste tandheugel, gedragen door het rechthoekige frame, kan er binnen een bepaalde afstand vrij in op en neer schuiven, zodat het rondsel in elke kant van de tandheugel kan grijpen. De doorlopende cirkelbeweging van het rondsel wordt omgezet in een heen en weer gaande rechtlijnige beweging van het rechthoekige frame."
});
