M507.tr(244, {
  title: "Wrijvingsdynamometer",
  lede: "Een dynamometer meet hoeveel vermogen een machine levert. Een wiel op de as van de machine draait in een klem. De klem zit aan een lange hefboom en aan het uiteinde van de hefboom hangen gewichten. De gewichten die de hefboom waterpas houden, laten zien hoe hard het wiel trekt.",
  alt: "Een wiel op een as draait in een huis dat aan een lange horizontale hefboom hangt. Op de hefboom staan drie bouten. Dicht bij het rechteruiteinde zitten twee kleine blokken, een erboven en een eronder. Aan het rechteruiteinde van de hefboom hangt aan touwen een schaal met gewichten.",
  parts: {
    pulley: { name: "Katrol", note: "Zit vast op de as van de machine die wordt getest. Hij draait de hele tijd. Kijk naar de rode streep." },
    blocks: { name: "Klemblokken", note: "Een huis om de katrol. De bouten knijpen het dicht, zodat het over de katrol wrijft en met hem mee wil draaien." },
    lever: { name: "Hefboom", note: "Een lange balk die aan het huis vastzit. Hij wordt met de katrol meegesleurd en de gewichten trekken hem terug." },
    scale: { name: "Schaal en gewichten", note: "Hangt aan het uiteinde van de hefboom. Voeg gewichten toe tot de hefboom waterpas tussen de twee stoppen zweeft." }
  },
  controls: { w: { label: "Gewichten in de schaal", presets: { 3: "Te licht", 5: "In evenwicht", 7: "Te zwaar" } } },
  speed: { label: "Snelheid van de katrol", unit: "tpm" },
  readouts: { l: "Hefboom", p: "Vermogen" },
  how: [
    "De katrol draait in het huis en wrijft eraan. De wrijving sleurt het huis, en de hefboom mee, in de richting waarin de katrol draait. De gewichten in de schaal trekken de hefboom de andere kant op.",
    "Als de gewichten te licht zijn, wint de wrijving en stijgt de hefboom tot hij tegen de bovenste stop komt. Als ze te zwaar zijn, zakt de hefboom naar de onderste stop. Als ze gelijk zijn, zweeft de hefboom waterpas tussen de stoppen. Dan vertellen de gewichten hoe hard de wrijving trekt. Vermenigvuldig dat met de snelheid van de katrol en je hebt het vermogen.",
    "Probeer Te licht, dan In evenwicht en dan Te zwaar, en kijk naar de hefboom. Verander daarna de snelheid van de katrol terwijl de hefboom waterpas is en zie het vermogen veranderen."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown tekent de katrol, het huis, de hefboom, de twee stoppen en de schaal. De muur waaraan ze hangen, de bouten, het aantal gewichten en de lengte van de hefboom zijn verzonnen. De bouten zijn zo ingesteld dat een vast aantal gewichten de wrijving in evenwicht houdt. De hefboom kantelt maar een beetje, zoals de stoppen toelaten. Het vermogen is berekend als gewicht maal lengte van de hefboom maal draaisnelheid.",
  values: { "Level": "Waterpas", "Up": "Omhoog", "Down": "Omlaag" },
  text: "Een dynamometer, of werktuig om de hoeveelheid nuttig effect te bepalen die door een drijfkracht wordt geleverd. Hij wordt als volgt gebruikt:— A is een glad gedraaide katrol, zo dicht mogelijk bij de drijfkracht op een as vastgezet. Twee houten blokken worden om deze katrol gepast, of een houten blok en een reeks banden die aan een band of ketting zijn bevestigd, zoals in de tekening, in plaats van een gewoon blok. De blokken, of het blok en de banden, zijn zo aangebracht dat ze door middel van de schroeven en moeren bovenop de hefboom D in de katrol kunnen bijten of ertegen kunnen drukken. Om de hoeveelheid kracht te schatten die door de as wordt overgebracht, hoeft men alleen de wrijving van de trommel A te bepalen wanneer deze in beweging is, en het aantal omwentelingen dat hij maakt. Aan het uiteinde van de hefboom D hangt een schaal B, waarin gewichten worden gelegd. De twee stoppen C, C' dienen om de hefboom zo dicht mogelijk bij de horizontale stand te houden. Stel nu dat de as in beweging is, dan worden de schroeven aangedraaid en gewichten in B gelegd, tot de hefboom bij het gewenste aantal omwentelingen de stand inneemt die in de tekening is getoond. Het nuttig effect is dan gelijk aan het product van de gewichten vermenigvuldigd met de snelheid waarmee het ophangpunt van de gewichten zou ronddraaien als de hefboom aan de as was bevestigd."
});
