M507.tr(350, {
  title: "Hefboom voor heen-en-weer-beweging",
  lede: "Een lange hefboom met aan elk uiteinde een sleuf zwaait om een pen die op een staaf rijdt. In de ene sleuf zit een pen die stilstaat. In de andere zit een pen die van links naar rechts beweegt. De hefboom schuift dan de staaf heen en weer in zijn geleiders.",
  alt: "Een schuine hefboom met aan elk uiteinde een sleuf ligt over een platte horizontale staaf. In de bovenste sleuf zit een pen die aan de muur vastzit. In de onderste sleuf zit een pen op een klein glijblok dat langs een rail beweegt. Het midden van de hefboom is gepend aan een paal op de staaf, die in twee geleiders glijdt.",
  parts: {
    slide: { name: "Bewegende pen", note: "Een pen op een klein glijblok dat langs een rail loopt. Dit is het onderdeel dat van links naar rechts wordt geduwd." },
    lever: { name: "Hefboom", note: "Heeft aan elk uiteinde een sleuf en is in het midden aan de staaf gepend. Hij leunt eerst de ene kant op, dan de andere." },
    bar: { name: "Staaf", note: "De platte staaf die in twee geleiders glijdt. Kijk hoe hij heen en weer beweegt." },
    pin: { name: "Vaste pen", note: "Beweegt niet. Hij zit in de bovenste sleuf en de hefboom glijdt erlangs als hij leunt." }
  },
  controls: { reach: { label: "Hoe ver de bewegende pen gaat", presets: { 20: "Kort", 45: "Gemiddeld", 55: "Lang" } } },
  readouts: { d: "Bewegende pen", b: "Staaf", t: "Helling van de hefboom" },
  values: { " deg": " graden" },
  how: [
    "Kijk naar de hefboom. Zijn bovenste sleuf glijdt over de vaste pen, dus de hefboom kan alleen om die pen leunen. De bewegende pen in de onderste sleuf duwt de onderkant van de hefboom naar links en rechts en de hefboom leunt mee.",
    "Het midden van de hefboom is gepend aan een paal op de staaf. Als de hefboom leunt, wordt die pen zijwaarts meegenomen en neemt hij de staaf mee. De staaf zit dichter bij de vaste pen dan de bewegende pen, dus hij beweegt veel minder dan de bewegende pen.",
    "Probeer de drie standen van de schuif. Een groter bereik laat de hefboom meer leunen en de staaf verder gaan, maar de staaf beweegt altijd minder dan de bewegende pen."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown toont geen aandrijving voor de onderste pen, dus er is een glijblok op een rail toegevoegd dat uit zichzelf heen en weer beweegt. De muur, de rail, de geleiders, de paal op de staaf en alle afmetingen zijn verzonnen. De paal is korter afgesneden dan in de tekening zodat hij vrij blijft van de vaste pen.",
  text: "Heen-en-weer-beweging. Als de pen in de bovenste sleuf stilstaat en de pen in de onderste sleuf wordt bewogen in de richting van de horizontale stippellijn, geeft de hefboom door zijn verbinding met de staaf aan de staaf een heen-en-weer-beweging in zijn geleiders, a, a."
});
