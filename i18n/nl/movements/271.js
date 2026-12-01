M507.tr(271, {
  title: "Hefboom met twee palen op een palstang",
  lede: "Een hefboom schommelt heen en weer. Twee kleine haken, pallen genoemd, hangen eraan en grijpen in de tanden van een lange stang. De ene pal trekt de stang mee op de opgaande slag en de andere op de neergaande. Zo blijft de stang bijna zonder pauze bewegen.",
  alt: "Een lange platte stang met fijne zaagtanden ligt op een lage tafel. Rechts draagt een hoge paal een hefboom met een lang handvat dat schuin omhoog naar rechts staat. Twee lange pallen hangen aan de hefboom en liggen langs de stang, met hun punten op de tanden. Aan het linkeruiteinde loopt een strook van de stang naar een kleine haspel.",
  parts: {
    lever: { name: "Zwaaiende arm", note: "Draait om een pen op de paal. Een hand op het lange handvat beweegt hem. De twee pallen hangen eraan, een boven de pen en een eronder." },
    pawls: { name: "Twee pallen", note: "Twee lange haken. Kijk goed: terwijl de ene een tand meetrekt, glijdt de andere terug over de tanden. Daarna wisselen ze." },
    bar: { name: "Palstang", note: "Een stang met zaagtanden. Elke tand heeft een lange helling en een korte steile kant. De rode merktekens laten zien hoe ver hij is opgeschoven." },
    reel: { name: "Strook en haspel", note: "Een strook zit vast aan het eind van de stang en loopt naar een kleine haspel. De haspel draait als de strook eraf wordt getrokken." }
  },
  controls: { swing: { label: "Zwaai van de hefboom", options: { "0.22": "Klein", "0.34": "Middel", "0.46": "Groot" } } },
  readouts: { bar: "Stang", lever: "Hefboom", who: "Trekt" },
  speed: { label: "Zwaaisnelheid", unit: " tpm" },
  how: [
    "Kijk hoe de hefboom om zijn pen schommelt. Een pal hangt aan een punt boven de pen en de andere aan een punt eronder. Als de hefboom draait, bewegen de twee punten tegengesteld: de ene gaat naar links terwijl de andere naar rechts gaat.",
    "Een pal die naar rechts wordt bewogen, pakt een tand bij de steile kant en sleept de stang mee. Op hetzelfde moment gaat de andere pal naar links. Hij glijdt de lange helling van een tand op en valt in de volgende holte. Als de hefboom terugdraait, wisselen de twee van taak. Zo wordt de stang bij beide slagen getrokken en staat hij maar een ogenblik stil terwijl de pallen wisselen.",
    "Probeer de drie zwaaien. Bij een kleine zwaai trekt elke pal de stang maar ongeveer een tand ver. Bij een grote zwaai trekt hij meerdere tanden ver en gaat de stang sneller."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown toont een stang op een tafel, een paal met een hefboom, twee lange pallen en een haspel. De tafel, de paal, de voet, de klemmen, de plaats van de pennen, de grootte van de tanden en de zwaaien van de hefboom zijn verzonnen. De stang is getoond als een eindeloze strook: alleen de tanden en rode merktekens glijden voorbij, dus hij raakt nooit op. Brown's tekening zegt niet welke kant de stang op gaat. Hier gaat hij naar rechts en trekt hij de strook van de haspel.",
  values: { " teeth": " tanden", "None": "Geen", "Both": "Beide", "Upper pawl": "Bovenste pal", "Lower pawl": "Onderste pal" },
  text: "Door de hefboom, waaraan de twee pallen vastzitten, te laten trillen, krijgt de palstang een bijna ononderbroken rechtlijnige beweging."
});
