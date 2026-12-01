M507.tr(174, {
  title: "Werkbankklem",
  lede: "Twee gebogen bekken draaien op schroeven die aan een werkbank zijn vastgemaakt. Als een plank ertussen wordt geduwd, draaien de bekken en sluiten ze zich om de zijkanten. Hoe harder de plank wordt geduwd, hoe steviger hij wordt vastgehouden.",
  alt: "Een platte plaat met twee gebogen bekken, de een boven de ander, elk draaiend op een schroef. Hun linkeruiteinden kruisen als de punten van een tang. Elke bek heeft rechts een ronde knobbel. Een lange plank komt van rechts, tussen de knobbels, en eindigt waar de bekken hem klemmen.",
  parts: {
    board: { name: "Plank", note: "De plank wordt van rechts naar binnen geduwd. Het is het enige wat je beweegt. Hij draait de bekken terwijl hij naar binnen gaat." },
    jaw: { name: "Bekken", note: "Twee gebogen armen, elk draaiend op een eigen schroef. De ronde knobbel rechts wordt door de plank opengeduwd. Het linkeruiteinde sluit zich dan om de plank." },
    screw: { name: "Schroeven", note: "Ze houden elke bek aan de plaat vast en laten hem draaien. Ze bewegen niet." },
    mark: { name: "Rode streep", note: "Een streep op de plank. Kijk ernaar om te zien hoe ver de plank naar binnen is gegaan." }
  },
  controls: { t: { label: "Dikte van de plank", presets: { 50: "Dun", 70: "Gemiddeld", 80: "Dik" } } },
  readouts: { x: "Plank naar binnen", a: "Hoek van de bek" },
  how: [
    "Duw de plank van rechts naar binnen. Zijn uiteinde raakt de ronde knobbel op elke bek en duwt de knobbels uit elkaar. Elke bek draait op zijn schroef, dus zijn linkeruiteinde zwaait naar de plank toe.",
    "De bekken draaien alleen zolang het uiteinde van de plank over de knobbels rijdt. Daarna schuift de plank eronder. Al snel bereikt de plank de gebogen linkeruiteinden van de bekken en kan hij niet verder. Hij wordt nu vastgehouden, en harder duwen houdt hem steviger vast. Trek de plank eruit en de bekken zwaaien terug.",
    "Probeer dun, dan dik. Kijk naar de hoek van de bek en hoe ver de plank naar binnen gaat voordat hij wordt vastgehouden."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown laat de twee bekken, de twee schroeven en de plank zien. De exacte vorm van de bekken, de achterplaat, de basis, de aanslagen die de bekken open houden en de keuze voor de dikte van de plank zijn verzonnen. De bekken staan de een voor de ander waar hun punten kruisen, zodat ze elkaar niet raken. Een echte klem heeft een lichte veer nodig om de bekken weer te openen, en wrijving is weggelaten.",
  values: {},
  text: "Werkbankklem van timmerlieden. Door de klem tussen de bekken te duwen, laat men ze op de schroeven draaien en klemmen ze de zijkanten vast."
});
