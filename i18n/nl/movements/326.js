M507.tr(326, {
  title: "Geleider voor een zuigerstang",
  lede: "Een blok schuift op en neer in een hoge sleuf in het frame van de machine. Het draagt de zuigerstang, dus de stang kan alleen recht bewegen. Een stang van de kruk duwt het blok, en het vliegwiel houdt alles soepel draaiend.",
  alt: "Een hoog, taps frame van een machine met een sleuf in het midden. Een blok schuift in de sleuf. Een stang verbindt het blok met een kruk bovenop het frame, en achter staat een groot vliegwiel.",
  parts: {
    crank: { name: "Vliegwiel en kruk", note: "Een zwaar wiel op een as, met een korte arm en een pen aan het voorste uiteinde. Het gewicht van het wiel houdt de kruk gelijkmatig draaiend." },
    rod: { name: "Drijfstang", note: "Verbindt de krukpen met de geleider. Hij helt de ene kant op, dan de andere, terwijl de kruk draait." },
    slide: { name: "Geleider", note: "Een blok dat in de sleuf van het frame past. De sleuf voorkomt dat het scheef gaat, dus het kan alleen op en neer." },
    wrist: { name: "Geleiderpen", note: "Houdt de drijfstang vast aan de geleider. Kijk hoe hij recht op en neer gaat terwijl de krukpen rondgaat." },
    piston: { name: "Zuigerstang en zuiger", note: "Gaat vanaf de geleider omlaag door de basis in de cilinder. Hij wordt door de stoom geduwd en getrokken." }
  },
  controls: { r: { label: "Slag van de kruk", presets: { "14": "Kort", "24": "Gemiddeld", "34": "Lang" } } },
  readouts: { p: "Geleider", t: "Stang helt", s: "Slag" },
  closed: "Cilinder",
  how: [
    "De krukpen gaat in een cirkel rond. De drijfstang verbindt hem met de geleider, en de geleider kan alleen op en neer. Zo duwt en trekt de draaiende pen de geleider langs een rechte lijn.",
    "De stang staat nooit helemaal rechtop. Hij helt de ene kant op, dan de andere. Een hellende stang duwt de geleider tegen de zijkant van de sleuf. De wand van de sleuf is vlak en nauwkeurig geschaafd, dus hij vangt die duw op en de zuigerstang wordt niet krom getrokken.",
    "De geleider gaat het snelst als de kruk horizontaal staat en staat even stil bovenaan en onderaan. Probeer een korte slag, dan een lange. Kijk hoe ver de geleider gaat en hoeveel de stang helt. Kies Dicht om de cilinder te zien zoals hij van buiten eruitziet."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown laat alleen het frame, de sleuf, de geleider, de kruk en het vliegwiel zien. De cilinder, zijn deksel, de basis, het lager, de krukarm, de stang en alle maten zijn verzonnen. De cilinder is doorzichtig getekend, zodat je de zuiger kunt zien.",
  text: "Een eenvoudig middel om de zuigerstang van een machine te geleiden of een evenwijdige beweging te geven. De geleider A beweegt in de verticale sleuf in het frame, die tot een zuiver vlak is geschaafd, en wordt erdoor geleid."
});
