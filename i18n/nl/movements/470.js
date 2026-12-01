M507.tr(470, {
  title: "Stoomhamer",
  lede: "Een zware hamer hangt aan een zuiger in een stoomcilinder. Stoom die onder de zuiger wordt toegelaten, tilt de hamer op. Als de stoom wordt afgelaten, valt de hamer op het hete ijzer en plet het.",
  alt: "Een hoog ijzeren frame op twee gebogen poten, met bovenop een stoomcilinder. Een stang komt van de cilinder omlaag naar een zwaar hamerblok boven een aambeeld. Een stoompijp komt van links binnen en een lange stang rechts loopt omlaag naar een handhefboom.",
  parts: {
    cyl: { name: "Cilinder", note: "Vast bovenop het frame. Hij is doorzichtig getekend, zodat je de zuiger erin kunt zien." },
    ham: { name: "Zuiger en hamer", note: "De zuiger, zijn stang en het hamerblok zijn één stuk. Stoom tilt hem op en zijn eigen gewicht brengt hem omlaag." },
    valve: { name: "Schuifklep", note: "Een klein blok in de stoomkast aan de voorkant van de cilinder. Omhoog laat het stoom onder de zuiger toe. Omlaag laat het de stoom af. Kijk hoe het beweegt vlak voor elke lift en elke val." },
    gear: { name: "Klepstangen en hendel", note: "De hendel rechtsonder bedient de klep via de lange stangen. De arbeider beweegt hem op de juiste momenten." },
    work: { name: "Heet ijzer", note: "Het stuk dat wordt gesmeed. Elke slag maakt het een beetje dunner en breder." }
  },
  speed: false,
  controls: { lift: { label: "Hoogte voordat de stoom wordt afgelaten", presets: { "30": "Lichte tik", "55": "Midden", "85": "Volle slag" } } },
  readouts: { st: "Stoom", bl: "Laatste slag", wk: "IJzer" },
  closed: "Cilinder",
  how: [
    "Kijk naar de rode klep aan de voorkant van de cilinder. Als hij omhoog gaat, stroomt er stoom onder de zuiger. De stoom duwt harder dan de hamer weegt, dus de hamer stijgt.",
    "Dan gaat de klep omlaag en ontsnapt de stoom. Niets houdt de hamer nu nog omhoog, dus hij valt vrij, steeds sneller, als een losgelaten steen. Hij raakt het ijzer met alle snelheid die hij onderweg heeft gekregen.",
    "Probeer een lichte tik, dan een volle slag. Een hogere lift geeft een snellere val en een hardere slag. Kijk hoeveel dunner het ijzer elke keer wordt. Kies Gesloten om de cilinder te zien zoals hij van buiten eruitziet."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De cilinder is doorzichtig getekend en de stoomkast is een simpele doos met één schuivend blok erin. Bij een echte hamer beweegt een arbeider de hendel. Hier beweegt het model hem als de hamer neerkomt en als hij de gekozen hoogte bereikt. De stangen naar de hendel, het aambeeldblok, het hete ijzer en alle maten en drukken zijn verzonnen. De blauwe stippen laten de stoom zien: donker als hij vers is en bleek als hij weggaat.",
  values: { "Coming in": "Komt binnen", "Going out": "Gaat weg", " m/s": " m/s", "None yet": "Nog geen", " cm": " cm" },
  text: "Stoomhamer. De cilinder is bovenaan vast en de hamer zit aan het onderste uiteinde van de zuigerstang. Stoom die afwisselend onder de zuiger wordt toegelaten en weer wordt afgelaten, tilt de hamer op en laat hem vallen."
});
