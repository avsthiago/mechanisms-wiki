M507.tr(299, {
  title: "Echappement van een oude klok",
  lede: "Een wiel met grote zaagtanden rond zijn rand wordt door een gewicht rondgetrokken. Twee armen op een schommelende staaf vangen om beurten zijn tanden, zodat het stap voor stap beweegt. Een slinger aan de staaf bepaalt het tempo. Zo hielden oude klokken de tijd bij.",
  alt: "Een brede rechtopstaande band, als een kroon, met een paar grote zaagtanden in de bovenrand. Vlak erboven wijst een staaf recht naar je toe, van het uiteinde gezien als een kleine cirkel. Twee korte armen spreiden zich van de staaf omlaag, een naar elke kant. Een arm reikt naar een tand aan de voorkant van de band en de andere naar een tand aan de achterkant. Een slinger hangt aan de staaf achter de band.",
  parts: {
    wheel: { name: "Kroonwiel", note: "Zijn tanden staan rond de rand omhoog als de punten van een kroon. Een gewicht, niet getoond, probeert het steeds te draaien. Kijk hoe de rode streep in een stap tegelijk rondgaat." },
    verge: { name: "Staaf en armen", note: "De staaf ligt over de top van het wiel. Een arm hangt in de tanden aan de voorkant en de andere in de tanden aan de achterkant. De armen heten paletten." },
    pend: { name: "Slinger", note: "Vast aan de staaf, dus de twee schommelen samen. Zijn lengte bepaalt hoe snel ze schommelen." }
  },
  controls: { len: { label: "Lengte van de slinger", presets: { "100": "Kort", "150": "Middel", "200": "Lang" } } },
  readouts: { beat: "Slagen", swing: "Zwaai" },
  how: [
    "Je kijkt langs de schommelende staaf. Het gewicht trekt het kroonwiel rond, dus de tanden het dichtst bij jou gaan naar rechts en de tanden aan de overkant naar links. Een tand aan de voorkant drukt op een arm en duwt hem weg. Dat laat de staaf draaien en zwaait de andere arm omlaag in de tanden aan de overkant.",
    "De eerste arm zwaait omhoog tot zijn tand onder het uiteinde door glipt. Het wiel springt verder, maar meteen landt een tand aan de overkant op de tweede arm. Die tand duwt de staaf de andere kant op terug. De slinger stopt niet meteen, dus een ogenblik duwt de arm het wiel zelfs achteruit. Elke duw en elke glip is een slag en het wiel gaat een tand verder per twee slagen.",
    "De slinger bepaalt hoe lang elke zwaai duurt. Een lange slinger zwaait langzamer, dus de slagen liggen verder uit elkaar en het wiel draait langzamer. Probeer Kort en dan Lang, en tel de slagen."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown toont alleen de band met tanden en de twee armen op hun staaf. De slinger, de palen, de voet, de as onder het wiel en de maten zijn verzonnen, en het gewicht dat het wiel laat draaien is weggelaten. De armen zijn een beetje korter dan Brown ze tekent, zodat elke tand op tijd wordt gevangen. De slinger moet een zwaai krijgen om te beginnen, zoals in een echte klok. De wrijving die de zwaai gelijkmatig houdt is een eenvoudige schatting.",
  values: { " a min": " per min" },
  text: "Een ouderwets klokkenechappement."
});
