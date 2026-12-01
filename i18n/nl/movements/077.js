M507.tr(77, {
  title: "Hefboom met twee palen",
  lede: "Een hefboom wiegt heen en weer naast een wiel met een ring van pennen. Twee stangen hangen aan de hefboom en duwen de pennen rond. Bij elke zwaai duwt er een, dus het wiel draait bijna de hele tijd dezelfde kant op.",
  alt: "Een wiel met vier spaken en een ring van korte pennen vlak bij zijn rand. Rechts ervan staat een rechtopstaande hefboom die vlak bij zijn midden op een pen draait. Twee stangen lopen van de hefboom naar het wiel, een van boven de pen en een van eronder, en elk eindigt in een haakvormige punt tussen de pennen.",
  parts: {
    lever: { name: "Hefboom", note: "Wiegt heen en weer op een pen. De ene stang zit boven de pen vast en de andere eronder, dus hun uiteinden bewegen tegengesteld." },
    wheel: { name: "Wiel met pennen", note: "Draait op zijn eigen as. Een ring van korte pennen steekt uit zijn voorkant. Kijk naar de rode spaak om te zien dat hij altijd maar één kant op gaat." },
    pawl: { name: "Palen", note: "Twee stangen met een haakvormige punt, palen genoemd. Elke punt duwt op de ene zwaai een pen en glijdt op de volgende terug over de pennen. Degene die duwt, wordt rood." }
  },
  controls: { swing: { label: "Zwaai van de hefboom", presets: { "15": "Minimaal", "40": "Gemiddeld", "60": "Groot" } } },
  speed: { label: "Wiegsnelheid", unit: " per min" },
  readouts: { lev: "Hefboom", turns: "Wiel" },
  how: [
    "De hefboom wiegt heen en weer op zijn pen. De bovenste stang zit boven de pen vast en de onderste eronder. Als de ene stang naar links beweegt, gaat de andere dus naar rechts.",
    "Elke stang eindigt in een haakvormige punt die tussen de pennen rust. Een lichte veer drukt hem omlaag. Als een stang naar links beweegt, duwt de platte voorkant van zijn punt een pen en draait het wiel. Als hij naar rechts beweegt, rijdt de schuine achterkant van zijn punt omhoog over de pennen erachter en valt hij in de volgende opening. Terwijl de ene stang terugglijdt, duwt de andere. Het wiel draait dus op beide zwaaien, met maar een korte pauze elke keer als de hefboom van richting verandert.",
    "De stang die duwt, wordt rood. Probeer Minimaal. De punten glijden niet meer terug voorbij een pen, dus het wiel beweegt nauwelijks. Probeer dan Groot en kijk hoe het bijna zonder stoppen draait."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown laat niet zien hoe de stangen het wiel vastgrijpen. Hier zijn de cirkels in zijn tekening korte pennen, en elke stang eindigt in een haakvormige punt die tussen de pennen valt. De verhoogde ring waarop de punten rusten, de veren, de plaat en de voet, het aantal pennen en alle afmetingen zijn verzonnen.",
  values: { " turns": " omwentelingen" },
  text: "De trilling van de hefboom, C, op het middelpunt of draaipunt, A, brengt een draaiende beweging van het wiel, B, teweeg door middel van de twee palen, die om beurten werken. Dit is bijna een ononderbroken beweging."
});
