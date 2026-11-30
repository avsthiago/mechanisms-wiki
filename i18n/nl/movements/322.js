M507.tr(322, {
  title: "Evenwijdige liniaal met driehoeken",
  lede: "Twee driehoeken zijn uit één rechthoek gesneden en met hun schuine kanten tegen elkaar gelegd. De ene schuift langs de andere, en zijn onderkant wijst altijd dezelfde kant op. Een potlood langs die kant trekt lijnen die elkaar nooit ontmoeten.",
  alt: "Twee platte rechthoekige driehoeken op een vel papier, rand tegen rand langs hun lange schuine zijde, met in elk een vingergat. Een potlood trekt horizontale lijnen langs de onderkant van de onderste driehoek terwijl die schuift.",
  parts: {
    held: { name: "Vastgehouden driehoek", note: "Plat op het papier gedrukt en stilgehouden. Zijn schuine kant is de baan." },
    moving: { name: "Schuivende driehoek", note: "Schuift langs de baan. Zijn onderkant beweegt over de pagina omlaag maar draait nooit." },
    pencil: { name: "Potlood", note: "Tekent langs de onderkant van de schuivende driehoek. Kijk hoe de lijnen zich opstapelen." }
  },
  controls: { step: { label: "Ruimte tussen de lijnen", presets: { "8": "Klein", "14": "Gemiddeld", "20": "Groot" } } },
  speed: { label: "Snelheid", unit: " cycli/min" },
  readouts: { s: "Geschoven", n: "Lijnen" },
  how: [
    "Kijk naar de lange schuine kanten. Ze liggen vlak tegen elkaar, dus de schuivende driehoek kan alleen langs die lijn bewegen. Hij kan niet draaien terwijl hij schuift.",
    "Omdat hij alleen schuift, houdt elke kant zijn richting. Het potlood loopt elke keer langs de onderkant, dus alle lijnen wijzen dezelfde kant op en ontmoeten elkaar nooit. Hoe verder de driehoek schuift, hoe verder de lijnen uit elkaar liggen.",
    "Probeer Klein, dan Groot. Een langere schuif geeft bredere tussenruimtes, maar de lijnen blijven evenwijdig."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Het vel papier en het potlood zijn toegevoegd om de lijnen te laten zien. De twee driehoeken zijn even dik, elk met een vingergat zoals getekend. In het echt druk je met een hand de ene driehoek neer en duw je de andere; hier blijft de bovenste stil. De maten zijn verzonnen.",
  values: { "of": "van" },
  text: "Een zeer handige constructie van een evenwijdige liniaal om mee te tekenen, gemaakt door een vierhoek langs de diagonaal door te snijden, waardoor twee rechthoekige driehoeken A en B ontstaan. Hij wordt gebruikt door de schuine zijde van de ene driehoek over die van de andere te schuiven."
});
