M507.tr(262, {
  title: "Excentrische kegel en rol, aanzicht van het uiteinde",
  lede: "Een kegel zit uit het midden op een schroef en een kleine rol wordt erop gedrukt. Terwijl de schroef draait, gaat de rol elke omwenteling sneller en langzamer. De schroef kruipt ook verder, dus de rol werkt zich langs de kegel omlaag en draait steeds langzamer.",
  alt: "Van het uiteinde gezien: een groot rond kegelvlak met daarop laag een kleinere ronde naaf waar de schroef doorheen gaat. Een kleine rol zit bovenop de kegel, vastgehouden door een vork op een geveerde stang aan een vaste arm. Erachter de moer op zijn voetstuk.",
  parts: {
    screw: { name: "Schroefas", note: "Draait met een vaste snelheid. Zijn schroefdraad loopt door een vaste moer, dus elke omwenteling verplaatst hem ook een beetje." },
    cone: { name: "Kegel", note: "Vast op de schroef, maar uit het midden, dus hij wiebelt als hij draait. De donkere lijn is de weg die de rol erop heeft afgelegd." },
    roller: { name: "Rol", note: "Neergedrukt op de kegel en door hem gedraaid. Kijk naar de donkere streep op zijn vlak om te zien hoe hij versnelt en vertraagt." },
    holder: { name: "Rolhouder en veer", note: "Een vork die de as van de rol draagt. Zijn stang schuift op en neer in een geleider en de veer drukt hem omlaag." },
    nut: { name: "Moer", note: "Blijft stil. De schroef draait erdoorheen, waardoor de as en de kegel verschuiven." }
  },
  controls: { e: { label: "Kegel uit het midden met", presets: { 0: "Gecentreerd", 9: "Zoals getekend", 14: "Meer" } } },
  readouts: { roll: "Rol", h: "Hoogte", mv: "Kegel verschoven" },
  viewLabels: { "3d": "Uiteinde", front: "Zijkant", side: "3D" },
  how: [
    "Van het uiteinde gezien lijkt de kegel een grote cirkel en de schroef gaat onder het midden erdoorheen. Terwijl hij draait, zwaait de kant onder de rol verder naar buiten en komt dan weer terug. De rol gaat mee op en neer.",
    "De rol wordt gedraaid door het oppervlak dat hij raakt. Als de verre kant van de kegel eronder zit, ligt dat oppervlak ver van de schroef en beweegt het snel, dus draait de rol snel. Een halve omwenteling later zit de nabije kant eronder en draait de rol langzaam. De schroefdraad loopt door een vaste moer, dus de kegel schuift elke omwenteling ook een beetje op. De rol komt op een dunner deel terecht en draait over het geheel langzamer.",
    "Kijk hoe de aflezingen Rol en Hoogte samen stijgen en dalen, elke omwenteling een keer. Elke daling is iets groter dan elke stijging, omdat de kegel onder de rol dunner wordt. Probeer Gecentreerd, en de rol draait met een vaste snelheid die maar heel zachtjes afneemt."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De vork, de stang, de veer en de paal en arm die ze vasthouden zijn verzonnen; Brown zegt alleen dat een veer of gewicht de rol omlaag drukt. Brown zegt dat de rol ook van richting verandert. Als de kegel maar een beetje uit het midden zit, zoals hij tekent, draait de rol nooit achteruit; wat heen en weer gaat is de rol zelf, die stijgt en daalt, waarbij elke daling langer is dan elke stijging. Als de rol het kleine uiteinde nadert, begint het model de run opnieuw.",
  values: { " rpm": " tpm" },
  text: "De eerste van deze figuren is een aanzicht van het uiteinde en de tweede een zijaanzicht van een opstelling van mechanisme om een reeks veranderingen van snelheid en richting te verkrijgen. D is een schroef waarop de kegel B excentrisch is geplaatst, en C is een wrijvingsrol die door een veer of gewicht tegen de kegel wordt gedrukt. Voortdurende draaiende beweging met gelijkmatige snelheid van de schroef D, die de excentrische kegel draagt, geeft de rol C een reeks veranderingen van snelheid en richting. Het moet duidelijk zijn dat bij elke omwenteling van de kegel de rol tegen een ander deel van de kegel zou drukken, en dat hij daarop een spiraal zou beschrijven met dezelfde steek als de schroef D. De rol C zou een heen-en-weergaande beweging ontvangen, waarbij de beweging in de ene richting korter is dan die in de andere."
});
