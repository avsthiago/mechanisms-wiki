M507.tr(121, {
  title: "Pal en palrad",
  lede: "Een stang gaat op en neer en een palrad draait in kleine stapjes. Een vinger op de schommelende schijf, de pal, duwt de tanden rond. Zet de pal om en het wiel draait de andere kant op.",
  alt: "Een grote ronde schijf met een palrad op hetzelfde middelpunt. Een stang komt van boven naar een pen aan de rechterkant van de schijf. Een scharnierende vinger bovenaan de schijf rust in de opening tussen twee tanden.",
  parts: {
    rod: { name: "Kruk en drijfstang", note: "Een kleine kruk bovenaan beweegt de stang op en neer. De stang laat de grote schijf heen en weer schommelen." },
    disc: { name: "Schommelende schijf", note: "Een grote schijf die los op de as van het palrad draait. Ze schommelt elke keer maar een klein stukje en draagt de pal." },
    cog: { name: "Palrad", note: "Het wiel dat wordt rondgedraaid. De tanden zijn aan beide kanten gelijk. Kijk naar de rode tand om te zien welke kant hij op gaat." },
    click: { name: "Pal", note: "Een vinger op de schijf. Op de ene zwaai duwt hij een tand voort en op de andere glijdt hij over de tanden heen." }
  },
  controls: { dir: { label: "Pal staat naar", options: { fwd: "Voren", back: "Achteren" } } },
  readouts: { rod: "Stang", cog: "Palrad" },
  speed: { label: "Snelheid van de kruk" },
  how: [
    "De kruk bovenaan beweegt de stang op en neer. De stang laat de grote schijf een klein stukje naar links schommelen en dan terug naar rechts. De pal zit vast aan de schijf, dus hij schommelt mee.",
    "Op de ene zwaai pakt de pal de zijkant van een tand en duwt het palrad een tand verder. Op de andere zwaai glijdt hij langs de andere kant van de tand omhoog en valt in de volgende opening. Het wiel staat dan stil, en daarom beweegt het in stapjes.",
    "Wil je het wiel de andere kant op laten draaien, zet dan de pal om. Hij pakt dan de andere kant van de tanden. Probeer Voren, dan Achteren en kijk naar de rode tand. Schaafmachines gebruiken dit om het werk beetje bij beetje door te schuiven."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown laat de stang bovenaan afgebroken zien, daarom is er een kleine kruk bij gemaakt om hem te bewegen. Het stangeinde is getekend als een simpel oog. De plaat, de voet, de pennen, de maten en het aantal tanden zijn verzonnen. De pal is een rechte vinger in plaats van Brown's gebogen vinger. Terwijl hij wordt omgezet, wacht de machine.",
  values: { " tooth": " tand", " teeth": " tanden" },
  text: "De heen en weer gaande rechtlijnige beweging van de stang die aan het schijfwiel vastzit, veroorzaakt een onderbroken draaiende beweging van het tandwiel door middel van de pal die aan het schijfwiel vastzit. Deze beweging, die omkeerbaar is door de pal om te zetten, wordt gebruikt voor de aanvoer van schaafmachines en ander gereedschap."
});
