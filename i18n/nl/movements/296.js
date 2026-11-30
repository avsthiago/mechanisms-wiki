M507.tr(296, {
  title: "Ankerechappement",
  lede: "Een horloge houdt de tijd bij met een klein wiel dat op een opgerolde veer heen en weer zwaait. Elke zwaai tikt een schommelende hefboom om en de hefboom laat het echappementswiel een halve tand verder gaan. Bijna elk opwindbaar horloge werkt zo.",
  alt: "Een wiel met puntige, schuine tanden. Erboven schommelt een plat stuk op een pen, met aan elke kant een haakvormige punt die in de tanden hangt. Een arm van het stuk reikt naar links en eindigt in een kleine vork. De vork past om een pen op een klein schijfje, dat op de as van een groter zwaaiend wiel met een opgerolde veer zit.",
  parts: {
    wheel: { name: "Echappementswiel", note: "De hoofdveer van het horloge, niet getoond, probeert het steeds rechtsom te draaien. Kijk naar de rode stip om te zien hoe het in kleine stappen verder gaat." },
    anchor: { name: "Anker en hefboom", note: "Een plat stuk dat op een pen schommelt. De twee haakvormige punten, paletten genoemd, vangen om beurten een tand. Zijn lange arm, de hefboom, eindigt in een vork met een inkeping." },
    balance: { name: "Onrust", note: "Een wiel dat de ene kant op zwaait en dan de andere. Het schijfje op zijn as draagt een pen. Kijk hoe de rode pen bij elke zwaai een keer in de inkeping van de vork gaat." },
    spring: { name: "Onrustveer", note: "Een opgerolde strook, aan zijn buitenuiteinde aan het frame vast en aan zijn binnenuiteinde aan de onrust. Ze trekt de onrust altijd terug naar het midden." }
  },
  controls: { spring: { label: "Onrustveer", options: { s: "Zacht", m: "Middel", h: "Stijf" } } },
  readouts: { beat: "Slagen", swing: "Zwaai" },
  how: [
    "Het echappementswiel probeert altijd te draaien, maar het anker laat het niet toe. Een palet staat een tand in de weg en houdt hem vast. Het grootste deel van elke zwaai raakt de onrust helemaal niets aan.",
    "In het midden van de zwaai loopt de rode pen in de inkeping van de vork en tikt de hefboom om. Dat tilt het palet los van zijn tand. Het uiteinde van het palet loopt schuin, dus als de tand eraf glijdt, duwt hij het anker verder dezelfde kant op. Nu geeft de vork de pen een kleine schop, die de onrust gaande houdt. Het andere palet is dan al ingevallen en vangt de volgende tand.",
    "De onrust en zijn veer bepalen het tempo, als een gewicht dat op een veer stuitert. Een stijve veer trekt de onrust harder terug, dus hij zwaait sneller en het horloge tikt sneller. Probeer Zacht en dan Stijf, en tel de slagen."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De onrust met zijn opgerolde veer, de twee pennen die de hefboom tegenhouden, de achterplaat en de maten zijn verzonnen. De tanden zijn hier recht en op de tekening gebogen. De hoofdveer is weggelaten en zijn duw op het wiel wordt als constant genomen. De onderdelen botsen en glijden zonder wrijving over elkaar en alleen de onrust en het wiel worden een beetje afgeremd.",
  values: { " a min": " per min" },
  text: "Ankerechappement. Het anker of stuk B, dat de paletten draagt, is bevestigd aan de hefboom E, C, aan welks ene uiteinde een inkeping E zit. Op een schijf die op de spil van de onrust is vastgezet, zit een kleine pen die in het midden van elke trilling in de inkeping komt, waardoor het palet tussen de tanden van het echappementswiel komt en zich er weer uit terugtrekt. Het wiel geeft aan elk van de paletten afwisselend een impuls als het een tand verlaat, en de hefboom geeft het onrustwiel afwisselend in tegengestelde richtingen een impuls."
});
