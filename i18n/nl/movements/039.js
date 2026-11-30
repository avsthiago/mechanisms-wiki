M507.tr(39, {
  title: "Zon en planeet",
  lede: "Een stang die door een machine op en neer wordt geduwd, draait een as rond en rond, zonder kruk. Een tandwiel aan het eind van de stang rolt om een tandwiel op de as. De as draait twee keer voor elke rondgang die het wiel van de stang eromheen maakt.",
  alt: "Twee even grote tandwielen in elkaar. Het linker, het zonnewiel, zit vast op een as met een vliegwiel met spaken erachter. Het rechter, het planeetwiel, zit vast aan de onderkant van een lange rechtopstaande stang. Een arm verbindt de middelpunten van de twee wielen. De bovenkant van de stang glijdt in een rechtopstaande geleider.",
  parts: {
    planet: { name: "Stang en planeetwiel", note: "Het tandwiel zit vast aan de onderkant van de stang, dus het draait nooit zelf rond. Het kantelt alleen een beetje als de stang scheef staat. De bovenkant van de stang glijdt op en neer in een geleider." },
    sun: { name: "Zonnewiel", note: "Vast op de as van het vliegwiel. Het planeetwiel rolt eromheen en drijft het aan. Kijk naar de rode streep om de omwentelingen te tellen." },
    arm: { name: "Arm", note: "Verbindt de middelpunten van de twee wielen. Ze draait vrij om de as en houdt het planeetwiel in aangrijping terwijl het rondgaat." },
    fly: { name: "Vliegwiel", note: "Een zwaar wiel op dezelfde as als het zonnewiel. Het houdt de as soepel draaiend tussen de duwen van de stang." }
  },
  controls: { size: { label: "Planeetwiel", options: { same: "Even groot als zon", small: "Half zo groot" } } },
  readouts: { arm: "Arm", sun: "Zonnewiel" },
  how: [
    "De stang gaat op en neer, en zijn tandwiel wordt rond het zonnewiel gedragen. De arm houdt de twee middelpunten bij elkaar. De stang helt een beetje, maar zijn tandwiel draait nooit helemaal rond.",
    "Denk dat het planeetwiel stilstaat terwijl het rondgedragen wordt. Zijn tanden rollen langs de tanden van de zon, als een wiel langs een bochtige weg. Eén rondgang draagt het zonnewiel één keer rond. Het rollen van de tanden voegt nog één omwenteling toe. Dus draait het zonnewiel twee keer per rondgang.",
    "Kijk naar de aanduidingen. Met even grote wielen maakt de zon twee omwentelingen voor elke omwenteling van de arm. Probeer Half zo groot en vergelijk. De extra omwenteling door het rollen is nu nog maar een halve."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown toont de twee tandwielen, de arm en de onderkant van de stang. De gleufring om het zonnewiel is hier getekend als een vliegwiel achter de tandwielen. De geleider boven aan de stang, de plaat en de voet, de maten en het aantal tanden zijn verzonnen. In een echte machine hangt de stang aan het uiteinde van een wippende balans in plaats van aan een rechte geleider. De keuze van de grootte van het planeetwiel is toegevoegd om te laten zien waar de tweede omwenteling vandaan komt.",
  values: { " turns": " omwentelingen" },
  text: "Zon-en-planeetbeweging. Het rechter tandwiel, het planeetwiel genoemd, is met een arm vastgemaakt aan het middelpunt van het andere, het zonnewiel, en die arm houdt een vaste afstand tussen hun middelpunten. Dit werd door James Watt gebruikt als vervanging van de kruk in een stoommachine, nadat het gebruik van de kruk door een ander was gepatenteerd. Elke omwenteling van het planeetwiel, dat stevig vastzit aan de drijfstang, geeft er twee aan het zonnewiel, dat met een spie vastzit op de as van het vliegwiel."
});
