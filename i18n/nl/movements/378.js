M507.tr(378, {
  title: "Slingerzaag",
  lede: "Een zwaar gewicht aan een lange stang zwaait heen en weer, als een schommel. Een koord verbindt de stang met een zaag, dus elke zwaai trekt de zaag mee. De zaag snijdt een liggende boomstam bij elke haal een stukje dieper.",
  alt: "Een driepotige standaard draagt een lange zwaaiende stang met een zwaar gewicht onderaan. Een koord loopt van de stang naar een spanzaag die in een open frame hangt. Twee touwen lopen van de zaag over twee kleine wielen op het frame naar twee gewichten. Onder de zaag ligt een ronde boomstam.",
  parts: {
    pend: { name: "Slinger", note: "Een stang die van de top van een standaard zwaait, met een zwaar blok bijna onderaan. Hij zwaait in zijn eigen vaste tempo." },
    saw: { name: "Zaag", note: "Een spanzaag met aan elk eind een handvat. Hij schuift heen en weer, en zakt naarmate de snede dieper wordt. Kijk naar het rode handvat." },
    rope: { name: "Koord en touwen", note: "Een koord verbindt de stang met de zaag. Twee touwen houden de zaag van boven omhoog en lopen over kleine wielen naar de gewichten." },
    weight: { name: "Gewichten", note: "Ze hangen aan de touwen en houden de zaag licht vast. Ze gaan omhoog en omlaag als de zaag schuift." },
    log: { name: "Boomstam", note: "De stam die wordt gezaagd. De donkere sleuf toont hoe diep de zaag erin is gegaan." }
  },
  controls: { len: { label: "Waar het blok op de stang zit", presets: { "120": "Hoog", "150": "Midden", "170": "Laag" } } },
  readouts: { a: "Zwaai", n: "Halen", d: "Diepte van de snede" },
  how: [
    "De stang zwaait van de top van de standaard. Als hij naar rechts zwaait, laat hij het koord los. Als hij naar links zwaait, trekt hij aan het koord, en de zaag wordt mee naar links getrokken. De gewichten aan de touwen trekken de zaag weer terug.",
    "Een slinger zwaait in een tempo dat alleen door zijn lengte wordt bepaald. Een langere slinger zwaait langzamer. Een kleine duw bij elke zwaai houdt hem gaande. Hier zit die duw ingebouwd, dus er is geen persoon nodig. Elke haal laat de zaag een beetje dieper bijten.",
    "Schuif het blok omhoog langs de stang, dan omlaag, en tel de halen per minuut. Een blok dat hoger zit maakt een kortere slinger. Hij zwaait sneller, dus de zaag maakt meer halen en de snede wordt eerder dieper."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De zwaai is berekend uit de echte beweging van een slinger, met een kleine ingebouwde duw bij elke zwaai in plaats van een persoon. De standaard, het frame, de gewichten, de maten en de snelheid van de snede zijn verzonnen. Het frame is eenvoudiger dan de tekening, en de zaag hangt aan touwen zonder geleideframe eromheen.",
  values: { " a min": " per min" },
  text: "Zaag om bomen om te zagen door de beweging van een slinger, voorgesteld als zagend aan een liggende boom."
});
