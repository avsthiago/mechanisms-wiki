M507.tr(175, {
  title: "Een omwenteling voor elke slag",
  lede: "De zuiger van een machine duwt een stang heen en weer. Elke duw, naar binnen of naar buiten, is een slag. Dit stangenstelsel laat een as precies een keer draaien voor elke slag. Een gewone kruk zou hem maar een keer laten draaien voor elke twee slagen.",
  alt: "Een hoog frame met een toren met gleuf rechts. Linksboven draait een krukarm, en een flauwe gestippelde cirkel laat de baan van zijn pen zien. Een stang loopt van de pen omlaag naar een blok dat op en neer schuift in een geleider rechts. Achter het frame verbinden een groot tandwiel en een klein tandwiel met een rode arm de twee.",
  parts: {
    wheel: { name: "Grote kruk", note: "Een groot tandwiel achter het frame met een arm ervoor. De pen op de arm gaat rond de gestippelde cirkel. De stang duwt hem. Hij draait een keer voor elke twee slagen." },
    crank: { name: "Kleine kruk", note: "Een klein tandwiel achter het frame met een rode arm op de achterkant. Het heeft de helft zoveel tanden, dus het draait twee keer zo snel. Kijk naar de rode arm. Hij draait een keer voor elke slag." },
    rod: { name: "Drijfstang", note: "Een platte staaf van de pen op de grote kruk naar het schuivende blok. Hij zwaait een beetje als de kruk draait." },
    block: { name: "Zuigerblok", note: "Het blok staat voor het uiteinde van de zuigerstang. Het kan alleen op en neer schuiven in de gleuf van de hoge toren." }
  },
  controls: {},
  readouts: { st: "Slagen", cr: "Kruk" },
  how: [
    "Het blok gaat op en neer. De stang draait de grote kruk. Twee tandwielen achter het frame, een groot en een klein, verbinden de grote kruk met de kleine rode. Kijk er vanuit de 3D-weergave naar.",
    "Het grote tandwiel heeft twee keer zoveel tanden als het kleine, dus de kleine kruk gaat twee keer rond voor elke omwenteling van de grote. De grote kruk draait een keer voor elke twee slagen. De kleine rode kruk draait dus een keer voor elke slag.",
    "Kijk naar de waarden. Elke keer dat het blok de bovenkant of de onderkant bereikt, gaat het aantal slagen met een omhoog. Het aantal omwentelingen van de kruk gaat tegelijk met een omhoog."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown laat een kruk, een gestippelde cirkel, een stang en een gleuf zien. Hij laat niet zien hoe je een omwenteling per slag krijgt. De twee tandwielen achter het frame, die het aantal omwentelingen verdubbelen, zijn verzonnen. De kleine rode kruk, de basis, het raampaneel en alle afmetingen ook. De gleuf is in de toren gesneden zoals getekend. De stang is langer en de gleuf dichterbij dan getekend, zodat de stang de pen helemaal rond kan bereiken.",
  values: { " stroke": " slag", " strokes": " slagen", " turns": " omwentelingen" },
  text: "Een middel om de kruk van een machine voor elke slag van de zuiger een volledige omwenteling te geven."
});
