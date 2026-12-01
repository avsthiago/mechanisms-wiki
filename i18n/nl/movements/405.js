M507.tr(405, {
  title: "Hyperbolen tekenen",
  lede: "Een liniaal die op een pen draait en een stuk koord tekenen een hyperbool, een kromme met twee open armen. Het potlood houdt het koord strak tegen de liniaal. Daarna gaat de liniaal naar de andere pen om de tegenoverliggende kromme te tekenen.",
  alt: "Twee stippellijnen kruisen elkaar op een vel papier. Twee pennen staan op de rechtopstaande lijn, een boven en een onder het kruispunt. Een lange liniaal draait op de bovenste pen. Een koord loopt van het onderste uiteinde van de liniaal langs zijn rand omhoog naar een potlood, en van het potlood naar de onderste pen. Het potlood tekent een kromme die om de onderste pen heen buigt.",
  parts: {
    rule: { name: "Liniaal", note: "Draait op de ene pen. Zijn rand wijst altijd recht naar die pen. Hij wordt omgedraaid om de andere helft van elke kromme te tekenen." },
    string: { name: "Koord", note: "Vastgemaakt aan het verre uiteinde van de liniaal en met een lus om de andere pen. Zijn lengte verandert nooit." },
    pins: { name: "Pennen", note: "Twee pennen op de rechtopstaande lijn. Het zijn de twee brandpunten van de krommen." },
    pencil: { name: "Potlood", note: "Houdt het koord strak tegen de liniaal. Kijk hoe het beide krommen volgt." }
  },
  controls: { a: { label: "Lengte van het koord", options: { "95": "Kort", "84": "Middel", "70": "Lang" } } },
  speed: { label: "Snelheid", unit: " rondes per min" },
  readouts: { r1: "Tot liniaalpen", r2: "Tot koordpen", d: "Verschil" },
  how: [
    "De liniaal draait op de bovenste pen. Het koord loopt van het uiteinde van de liniaal langs zijn rand naar het potlood en dan naar de onderste pen. Als de liniaal naar buiten zwaait, schuift het potlood eroverheen en tekent de onderste kromme. Dan wordt de liniaal omgedraaid om de andere helft te tekenen.",
    "Als het potlood zich van de pen van de liniaal verwijdert, wordt het koord langs de liniaal korter. Al dat koord gaat naar het deel tussen het potlood en de andere pen. De twee afstanden worden dus evenveel groter en hun verschil verandert nooit. Daardoor is de kromme een hyperbool.",
    "Daarna wisselen de liniaal en het koord van pen en wordt de bovenste kromme op dezelfde manier getekend. Probeer een kort koord, dan een lang, en kijk naar het verschil in de uitlezingen en de vorm van de krommen."
  ],
  note: "Dit model is nagebouwd naar Brown's beschrijving. Het papier, de lengte van de liniaal en de lengtes van het koord zijn verzonnen. Brown tekent een draad die aan het uiteinde van de liniaal is vastgemaakt. Hier ligt hij langs de rand van de liniaal. De liniaal wordt van zijn pen getild om hem om te draaien en naar de andere pen te verplaatsen. Brown noemt de kromme op één plek een parabool, maar het gereedschap tekent een hyperbool.",
  text: "Mechanisch middel om hyperbolen te tekenen, als hun brandpunten en toppen gegeven zijn. Stel dat de krommen twee tegenover elkaar liggende hyperbolen zijn, en dat de punten op de verticale stippellijn in het midden hun brandpunten zijn. Het ene uiteinde van de liniaal draait om het ene brandpunt als middelpunt, waar een rand langs loopt. Het ene uiteinde van een draad is als lus om een pen gelegd die in het andere brandpunt is gestoken, en het andere uiteinde wordt vastgehouden aan het andere uiteinde van de liniaal, met net genoeg speling ertussen om de hoogte de top te laten bereiken wanneer de liniaal samenvalt met de middenlijn. Een potlood in de bocht, dicht tegen de liniaal gehouden terwijl deze van de middenlijn wordt bewogen, tekent de ene helft van de parabool. De liniaal wordt dan omgedraaid voor de andere helft."
});
