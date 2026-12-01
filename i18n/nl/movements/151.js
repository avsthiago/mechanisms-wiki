M507.tr(151, {
  title: "Worm en rechts- en linksdraaiende schroeven",
  lede: "Een kleine schroef op de bovenste as, de worm, laat een tandwiel draaien, het wormwiel. Het wiel zit op een lange as met schroefdraad die in de linkerhelft de ene kant op loopt en in de rechterhelft de andere kant op. Twee blokken op de draad schuiven naar elkaar toe of van elkaar af, langzaam en met veel kracht.",
  alt: "Een lange, waterpas liggende as met bij elk uiteinde schroefdraad en in het midden een hoog, dun tandwiel. Boven het wiel zit een korte schroef op een as die naar jou wijst en eindigt in een ronde krukschijf. Op elke draad zit een blok.",
  parts: {
    worm: { name: "Worm", note: "Een korte schroef op de bovenste as, die het wiel aandrijft. Het ronde uiteinde wijst naar jou, met een rode streep zodat je de omwentelingen kunt tellen." },
    wheel: { name: "Wormwiel", note: "Het zit midden op de lange as en wordt door de worm rondgedraaid. Kijk naar de rode tand die langzaam rondkruipt." },
    screw: { name: "Aangedreven as", note: "De draad op de linkerhelft loopt de ene kant op. De draad op de rechterhelft loopt de andere kant op. De rode strepen laten zien dat de as draait." },
    nuts: { name: "Moeren", note: "Twee paarse blokken, een op elke draad. Ze kunnen niet draaien, dus de draden duwen ze langs de as. Kijk hoe ze bewegen." }
  },
  controls: { dir: { label: "Draai de worm zodat de moeren", options: { in: "naar elkaar toe gaan", out: "van elkaar af gaan" } } },
  readouts: { turns: "Worm", gap: "Tussenruimte" },
  speed: { label: "Snelheid van de worm", unit: " tpm" },
  how: [
    "Draai aan het krukuiteinde van de bovenste schroef, de worm. De draad duwt de tanden van het wiel een stukje op, een tand per omwenteling. Het wiel draait dus veel langzamer dan de worm.",
    "Het wiel zit vast aan een lange as, dus de as draait met het wiel mee. De linkerhelft van de as heeft draad die de ene kant op loopt. De rechterhelft heeft draad die de andere kant op loopt. Elk blok, een moer, kan niet draaien. De draad duwt het langs de as. De twee draden duwen de tegenovergestelde kant op, dus de moeren gaan naar elkaar toe of van elkaar af.",
    "De worm is snel en de moeren zijn langzaam, dus de moeren verschuiven maar heel weinig bij elke omwenteling van de worm. Probeer naar elkaar toe, dan van elkaar af en kijk naar de tussenruimte tussen de moeren."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De basis, de standaards aan de uiteinden van de lange as, de plaat die de worm vasthoudt, de rail die de moeren tegenhoudt om te draaien, de krukschijf en de afmetingen zijn verzonnen. Het wiel heeft gewone rechte tanden, zoals getekend. De moeren stoppen als ze het einde van de draad bereiken. In een echte machine zou de worm daar vastlopen.",
  values: { " turns": " omwentelingen" },
  text: "Doorlopende cirkelvormige beweging wordt een doorlopende maar veel langzamere rechtlijnige beweging. De worm op de bovenste as, die op het tandwiel op de schroefas werkt, laat de rechts- en linksdraaiende schroefdraden de moeren die erop zitten naar elkaar toe of van elkaar af bewegen, afhankelijk van de draairichting."
});
