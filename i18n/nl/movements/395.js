M507.tr(395, {
  title: "Vierwegkraan",
  lede: "Een ronde plug draait in een huis met vier pijpen. Twee gebogen kanalen in de plug verbinden de pijpen twee aan twee. Een kwartslag verandert de paren, dus de stoom gaat naar het andere uiteinde van de cilinder.",
  alt: "Een doorsnede van een ronde plug in een vierkant huis. Vier pijpen verlaten het huis aan de boven-, onder-, linker- en rechterkant. Twee gebogen kanalen in de plug verbinden naburige pijpen en zijn gekleurd om stoom die binnenkomt en gebruikte stoom die naar buiten gaat te laten zien.",
  parts: {
    plug: { name: "Plug", note: "Het ronde deel dat draait. De rode stip laat zien hoever het gedraaid is. De twee gebogen kanalen zijn erdoorheen gesneden." },
    steam: { name: "Verse stoom", note: "Komt binnen bij de bovenste pijp, loopt door een kanaal in de plug en gaat naar een uiteinde van de cilinder." },
    exhaust: { name: "Gebruikte stoom", note: "Komt terug van het andere uiteinde van de cilinder, loopt door het andere kanaal en verlaat het huis door de onderste pijp." }
  },
  controls: { pos: { label: "Stand van de plug", options: { "1": "Stoom naar links", "2": "Stoom naar rechts" } } },
  closed: "Huis",
  readouts: { in: "Stoom gaat naar", out: "Afvoer uit" },
  how: [
    "De stoom komt binnen bij de bovenste pijp. De linker- en rechterpijp gaan naar de twee uiteinden van een stoomcilinder. De onderste pijp laat gebruikte stoom ontsnappen. De plug heeft twee gebogen kanalen. Elk kanaal verbindt twee pijpen die naast elkaar liggen.",
    "In de eerste stand verbindt het ene kanaal de bovenste pijp met de linkerpijp. Verse stoom duwt de zuiger van links. Het andere kanaal verbindt de rechterpijp met de onderste pijp, dus de stoom aan de rechterkant wordt naar buiten geduwd.",
    "Draai de plug een kwartslag en de kanalen schuiven door naar het volgende paar pijpen. Nu gaat verse stoom naar het rechteruiteinde en wordt het linkeruiteinde afgevoerd. Kies elke stand en kijk naar de kleuren. Kies Gesloten om de kraan van buiten te zien."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening, die de twee standen naast elkaar toont. Hier draait één plug tussen die twee. Het huis, de achterplaat en de lengte van de pijpen zijn verzonnen. De plug en het huis zijn opengesneden, zodat je de kanalen kunt zien. De cilinder waar de pijpen naartoe lopen is niet getekend. In het echt wordt de plug met een handhefboom gedraaid. Die is weggelaten.",
  values: { "Left end": "Linkeruiteinde", "Right end": "Rechteruiteinde", "Shut": "Dicht" },
  text: "Vierwegkraan, vele jaren geleden gebruikt op stoommachines om stoom in de cilinder toe te laten en af te voeren. De twee afgebeelde standen ontstaan door een kwartslag van de plug. Als we aannemen dat de stoom bovenin binnenkomt, is in de bovenste figuur de afvoer aan het rechteruiteinde van de cilinder, en in de onderste figuur aan het linkeruiteinde, waarbij de stoom uiteraard aan de tegenovergestelde poort binnenkomt."
});
