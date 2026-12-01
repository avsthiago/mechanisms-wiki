M507.tr(93, {
  title: "Kruk in een gleufjuk",
  lede: "Een kruk laat een pen in een cirkel rondgaan. De pen glijdt langs een lange gleuf in een juk. Het juk beweegt alleen omhoog en omlaag en neemt een rechte stang mee. Een scharnierende drijfstang is niet nodig.",
  alt: "Een ronde krukschijf met een rode pen, achter een lang horizontaal frame met een gleuf. De pen zit in de gleuf. Een rechtopstaande stang zit vast aan het frame en loopt boven en onder door een geleider.",
  parts: {
    disc: { name: "Krukschijf", note: "Een schijf vast op een as. De pen zit vlak bij de rand, dus hij gaat rond in een cirkel als de as draait." },
    pin: { name: "Krukpen", note: "De rode pen die in de gleuf zit. Kijk ernaar. Hij gaat rond in een cirkel en glijdt heen en weer langs de gleuf." },
    yoke: { name: "Gleufjuk", note: "Een plat frame met een lange gleuf. De pen duwt tegen de zijkanten omhoog en omlaag, maar kan vrij langs de gleuf glijden." },
    rod: { name: "Stang", note: "Vast aan het juk, boven en onder. Hij glijdt door twee vaste geleiders, dus hij beweegt alleen recht omhoog en omlaag." }
  },
  controls: { r: { label: "Afstand van de pen tot de as", options: { "30": "Dichtbij", "48": "Midden", "66": "Zoals getekend" } } },
  readouts: { y: "Slag van de stang" },
  how: [
    "De as draait en de rode pen gaat rond in een cirkel. De pen zit in de gleuf van het juk. De gleuf is lang en recht, en ligt dwars op de richting waarin de stang beweegt.",
    "Als de pen omhoog gaat, tilt hij het juk op. Als hij omlaag gaat, zakt het juk. Als hij naar links of rechts gaat, glijdt hij alleen langs de gleuf en duwt hij niet. Zo gaat de stang alleen omhoog en omlaag. Hij is het snelst als de pen op gelijke hoogte met de as is, en hij staat even stil boven en onder.",
    "De stang legt twee keer zoveel af als de afstand van de pen tot de as. Probeer Dichtbij, dan Zoals getekend, en kijk hoe de slag verandert."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De geleiders, de plaat achter de as, het voetstuk en alle afmetingen zijn verzonnen. De schijf zit achter het juk zodat je de pen in de gleuf kunt zien. De andere afstanden van de pen zijn toegevoegd om te vergelijken.",
  text: "Krukbeweging, met de krukpen werkend in een gleufjuk, waardoor de heen-en-weer zwaaiende drijfstang of pitman overbodig wordt."
});
