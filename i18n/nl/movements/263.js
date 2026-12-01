M507.tr(263, {
  title: "Excentrische kegel en rol, zijaanzicht",
  lede: "Een schroef draagt een kegel, uit het midden vastgezet, en windt zich langzaam door een moer. Een kleine rol die op de kegel wordt gedrukt, wordt erdoor gedraaid. Zijn snelheid stijgt en daalt elke omwenteling en neemt langzaam af terwijl de kegel eronder verder schuift.",
  alt: "Van opzij gezien: een kegel die op zijn zij ligt met het grote uiteinde naar links, op een lange schroef. De schroef loopt naar rechts door een moer op een voetstuk. Een kleine rol op een geveerde vork rust bovenop de kegel dicht bij het grote uiteinde.",
  parts: {
    screw: { name: "Schroefas", note: "Draait met een vaste snelheid. Zijn schroefdraad loopt door een vaste moer, dus elke omwenteling verplaatst hem ook een beetje." },
    cone: { name: "Kegel", note: "Vast op de schroef, maar uit het midden, dus hij wiebelt als hij draait. De donkere lijn is de weg die de rol erop heeft afgelegd." },
    roller: { name: "Rol", note: "Neergedrukt op de kegel en door hem gedraaid. Kijk naar de donkere streep op zijn vlak om te zien hoe hij versnelt en vertraagt." },
    holder: { name: "Rolhouder en veer", note: "Een vork die de as van de rol draagt. Zijn stang schuift op en neer in een geleider en de veer drukt hem omlaag." },
    nut: { name: "Moer", note: "Blijft stil. De schroef draait erdoorheen, waardoor de as en de kegel verschuiven." }
  },
  controls: { e: { label: "Kegel uit het midden met", presets: { 0: "Gecentreerd", 9: "Zoals getekend", 14: "Meer" } } },
  readouts: { roll: "Rol", h: "Hoogte", mv: "Kegel verschoven" },
  viewLabels: { "3d": "Zijkant", front: "Uiteinde", side: "3D" },
  how: [
    "Van opzij zie je de schroef, de kegel en de moer op een rij. De schroef draait met een vaste snelheid. Zijn schroefdraad loopt door de moer, die stilstaat, dus de schroef en de kegel schuiven elke omwenteling een beetje naar links.",
    "De rol blijft op één plek boven de kegel. Dus terwijl de kegel naar links schuift, raakt de rol elke omwenteling een dunner deel ervan. Een dunner deel beweegt langzamer, dus draait de rol langzamer. Zijn pad op de kegel is een spiraal, getoond door de donkere lijn, met dezelfde afstand als de schroefdraad van de schroef.",
    "De kegel zit ook uit het midden, dus hij wiebelt. Elke omwenteling stijgt en daalt de rol en gaat zijn snelheid op en neer. Kijk hoe de aflezing Rol tijdens elke omwenteling verandert terwijl hij langzaam afneemt. Probeer Gecentreerd om het wiebelen te stoppen en dan Meer om het groter te maken."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De vork, de stang, de veer en de paal en arm die ze vasthouden zijn verzonnen; Brown zegt alleen dat een veer of gewicht de rol omlaag drukt. Brown zegt dat de rol ook van richting verandert. Als de kegel maar een beetje uit het midden zit, zoals hij tekent, draait de rol nooit achteruit; wat heen en weer gaat is de rol zelf, die stijgt en daalt, waarbij elke daling langer is dan elke stijging. Als de rol het kleine uiteinde nadert, begint het model de run opnieuw.",
  values: { " rpm": " tpm" },
  text: "De eerste van deze figuren is een aanzicht van het uiteinde en de tweede een zijaanzicht van een opstelling van mechanisme om een reeks veranderingen van snelheid en richting te verkrijgen. D is een schroef waarop de kegel B excentrisch is geplaatst, en C is een wrijvingsrol die door een veer of gewicht tegen de kegel wordt gedrukt. Voortdurende draaiende beweging met gelijkmatige snelheid van de schroef D, die de excentrische kegel draagt, geeft de rol C een reeks veranderingen van snelheid en richting. Het moet duidelijk zijn dat bij elke omwenteling van de kegel de rol tegen een ander deel van de kegel zou drukken, en dat hij daarop een spiraal zou beschrijven met dezelfde steek als de schroef D. De rol C zou een heen-en-weergaande beweging ontvangen, waarbij de beweging in de ene richting korter is dan die in de andere."
});
