M507.tr(166, {
  title: "Kruk en stang met gleuf",
  lede: "Een schijf draait een pen rond in een cirkel. De pen zit in een lange gleuf in het uiteinde van een stang. De stang trekt een mal heen en weer, maar aan elk uiteinde van de reis glijdt de pen langs de gleuf en wacht de mal. Een steenpers gebruikt dit om de klei de tijd te geven erin te vallen.",
  alt: "Een grote ronde schijf met een rode pen bij de rand. Een platte stang ligt over de schijf met een afgeronde lus met gleuf om de pen, en loopt naar rechts naar een groene mal op een tafel.",
  parts: {
    disc: { name: "Krukschijf en as", note: "Een ronde schijf op een as. Hij draagt de pen, dus de pen gaat rond in een cirkel als de schijf draait." },
    pin: { name: "Krukpen", note: "De rode pen die op de schijf vastzit. Kijk hoe hij aan elk uiteinde van de reis langs de gleuf glijdt." },
    rod: { name: "Stang met gleuf", note: "Een stang met een lange gleuf in het uiteinde. De pen trekt of duwt hem alleen als hij een uiteinde van de gleuf bereikt. Tussendoor wacht de stang." },
    mould: { name: "Steenmal", note: "Het blok aan het verre uiteinde van de stang. Het schuift op een tafel en staat stil aan elk uiteinde van zijn reis." }
  },
  controls: { w: { label: "Lengte van de gleuf", options: { 10: "Kort", 23: "Zoals getekend", 45: "Lang" } } },
  readouts: { x: "Stand van de mal", s: "Slag" },
  how: [
    "De schijf draait en de rode pen gaat rond in een cirkel. De stang heeft een lange gleuf in zijn uiteinde, en de pen zit erin. Het verre uiteinde van de stang zit met een pen vast aan een mal die over een tafel schuift.",
    "Midden in de reis drukt de pen op een uiteinde van de gleuf en sleept de stang en de mal mee. Vlak bij elk uiteinde van de reis beweegt de pen meer dwars dan langs, dus hij glijdt gewoon langs de gleuf en de mal staat stil. In een steenpers wacht de mal aan het ene uiteinde terwijl er klei in valt, en aan het andere terwijl de steen eruit wordt gehaald.",
    "Probeer kort, dan lang. Een korte gleuf geeft een lange reis en korte rustpauzes. Een lange gleuf geeft een korte reis en lange rustpauzes. Kijk hoe de slag verandert tussen in beweging en in rust."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De tafel, de mal, de plaat achter de schijf en alle afmetingen zijn verzonnen. De korte en lange gleuf zijn toegevoegd om te vergelijken.",
  values: { "Moving": "In beweging", "Resting": "In rust" },
  text: "De draaiing van de schijf met de krukpen geeft een heen-en-weergaande beweging aan de drijfstang, en de gleuf laat de stang aan het einde van elke slag stilstaan; het is gebruikt in een steenpers, waarin de drijfstang een mal heen en weer trekt en aan het einde van elke slag laat rusten, zodat de klei erin kan worden gelegd en de steen eruit kan worden gehaald."
});
