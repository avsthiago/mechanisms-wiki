M507.tr(120, {
  title: "Getande bekken",
  lede: "Twee gebogen bekken zwaaien om één pen, als een tang. Elk bek wordt bewogen door een getande arm, en één kleine as laat beide armen draaien. Een beetje aan de as draaien sluit de bekken om wat ertussen zit, en ze grijpen heel hard.",
  alt: "Twee gebogen bekken die naar boven openen als een C, verbonden bij een ronde pen. Onder de pen kijken een kleine getande arm en een gebogen getande rand naar elkaar. Een as met twee kleine tandwielen zit ertussen, elk tandwiel raakt er één. Rode merktekens tonen de punten van de bekken.",
  parts: {
    drive: { name: "As en rondsels", note: "Eén as draagt twee kleine tandwielen, rondsels genoemd. Eén rondsel raakt elke getande arm, dus één omwenteling van de as beweegt beide." },
    driven: { name: "Bek met buitentanden", note: "De linkerbek. Zijn arm heeft tanden aan de buitenrand, en het bovenste rondsel duwt ertegen. Kijk naar de rode punt." },
    out: { name: "Bek met binnentanden", note: "De rechterbek. Zijn arm is een gebogen rand met tanden aan de binnenrand, en het onderste rondsel duwt ertegen." }
  },
  controls: { work: { label: "Tussen de bekken", options: { none: "Niets", rod: "Dunne staaf", bar: "Dikke balk" } } },
  readouts: { turns: "As", gap: "Opening van de bekken" },
  how: [
    "De as laat beide rondsels draaien. Het bovenste rondsel duwt de arm met buitentanden de ene kant op. Het onderste rondsel duwt de rand met binnentanden de andere kant op. Zo zwaaien de twee bekken naar elkaar toe.",
    "De rondsels zijn klein en de armen zijn groot, dus de as draait ongeveer vier keer voor elke draai van een bek. Elke bek beweegt langzaam maar duwt met ongeveer vier keer de kracht waarmee de as draait. Daarom grijpen de bekken zo hard.",
    "Probeer Niets, dan Dunne staaf, dan Dikke balk. De bekken stoppen als ze het raken, en de as stopt mee. Kijk naar de opening en de omwentelingen van de as."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown toont de twee bekken, de twee getande armen en de as. De pen, de plaat, de afmetingen en het aantal tanden zijn verzonnen. De twee armen zitten achter elkaar zodat ze elkaar niet raken. De as zwaait heen en weer, omdat de armen maar een kort stuk tanden hebben. De staaf en de balk zijn toegevoegd om de bekken te laten grijpen.",
  values: { " turns": " omwentelingen" },
  text: "Elke bek is bevestigd aan een van de twee segmenten, waarvan het ene tanden aan de buitenkant heeft en het andere tanden aan de binnenkant. Als de as met de twee rondsels wordt gedraaid, waarvan het ene in het ene en het andere in het andere segment grijpt, worden de bekken met grote kracht tegen elkaar gebracht."
});
