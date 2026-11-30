M507.tr(344, {
  title: "Oscillerende stoommachine",
  lede: "Stoom duwt een zuiger heen en weer in een cilinder en een kruk verandert die duw in een draaiing. Hier wordt de cilinder in het midden op twee pennen vastgehouden, zodat hij kan schommelen. De zuigerstang kan dan rechtstreeks aan de kruk zitten, zonder glijdende geleider.",
  alt: "Een stoomcilinder, opengesneden om de zuiger te tonen, vastgehouden op pennen in het midden. Een stang loopt van de zuiger omhoog naar de pen van een kruk bovenaan en de cilinder schommelt als de kruk draait.",
  parts: {
    cyl: { name: "Cilinder", note: "Aan de voorkant opengesneden zodat je erin kunt kijken. Hij rust op twee pennen in het midden en schommelt van links naar rechts." },
    piston: { name: "Zuiger en zuigerstang", note: "De zuiger glijdt in de cilinder. Zijn stang gaat recht omhoog naar de kruk." },
    crank: { name: "Kruk", note: "Een arm die vastzit aan een draaiende as. Hij verandert de heen-en-weer-duw van de zuiger in een draaiing." },
    pin: { name: "Krukpen", note: "Waar de stang aan de kruk zit. Kijk hoe hij in een cirkel rondgaat." }
  },
  controls: { arm: { label: "Krukarm", presets: { 20: "Kort", 30: "Gemiddeld", 42: "Lang" } } },
  readouts: { sw: "Zwaai", tr: "Zuigerslag" },
  closed: "Cilinder",
  how: [
    "Kijk naar de cilinder. Hij blijft niet stil. Hij schommelt een beetje naar de ene kant en dan naar de andere, één keer bij elke omwenteling van de kruk. De pennen in het midden zijn het draaipunt.",
    "De stang hoort bij de zuiger en zit vast aan de krukpen. De pen draait in een cirkel, dus de stang wijst altijd naar hem. De cilinder moet meedraaien om bij te blijven. Omdat hij met de stang meedraait, duwt niets de zuiger zijwaarts en is er geen geleider nodig.",
    "Probeer een korte krukarm, dan een lange. De lange arm laat de zuiger verder gaan en de cilinder schommelt meer. Kies Gesloten om de cilinder te zien zoals hij er van buiten uitziet."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De voorste helft van de cilinder is weggesneden zodat je de zuiger ziet. De twee vaste balken, de pennen, de as en alle afmetingen zijn verzonnen. Stoomleidingen en kleppen zijn weggelaten.",
  text: "Oscillerende machine. De cilinder heeft tappen in het midden van zijn lengte die in vaste lagers draaien en de zuigerstang is rechtstreeks met de kruk verbonden, zonder geleiders."
});
