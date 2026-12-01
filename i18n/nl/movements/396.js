M507.tr(396, {
  title: "Reeds anker- en hefboomechappement",
  lede: "Een onrust zwaait heen en weer op een opgerolde veer en houdt de tijd bij. Een hefboom houdt het echappementswiel stil tussen de zwaaien. De onrust krijgt bij elke zwaai een duw: de ene kant op via de hefboom, de andere kant op rechtstreeks van een tand van het wiel.",
  alt: "Een grote onrust links. Een kleiner wiel met scherpe, hellende tanden rechts overlapt de rand ervan. Een rechte hefboom ligt dwars over het midden van het getande wiel. Het linkeruiteinde is een kleine vork naast een rol op de as van de onrust. Het rechteruiteinde wipt op een pen en draagt een gebogen stuk met een haakvormige punt boven en onder het wiel.",
  parts: {
    wheel: { name: "Echappementswiel", note: "De aandrijfveer van het horloge, niet getoond, probeert het steeds met de klok mee te draaien. Kijk naar de rode stip om te zien dat het in twee stappen verder gaat, de ene langer dan de andere." },
    anchor: { name: "Hefboom en paletten", note: "Eén stuk dat op een pen wipt. De twee haakvormige punten, paletten genoemd, houden om de beurt een tand vast. Het bovenste houdt alleen vast. Het onderste heeft een schuin uiteinde waar een tand tegen kan duwen. Het verre uiteinde van de hefboom is een vork met een kerf." },
    balance: { name: "Onrust", note: "Een wiel dat de ene kant op zwaait en dan de andere. De rol op zijn as draagt een rode pen die de vork bedient, en een lange vinger met een rode stip. Kijk hoe een tand bij de ene zwaai de vinger duwt en de vork bij de volgende zwaai de pen." },
    spring: { name: "Spiraalveer", note: "Een opgerolde strip, aan de buitenkant vast aan het frame en aan de binnenkant aan de onrust. Hij trekt de onrust altijd terug naar het midden." }
  },
  controls: { spring: { label: "Spiraalveer", options: { s: "Zacht", m: "Middel", h: "Stug" } } },
  readouts: { beat: "Slagen", swing: "Zwaai" },
  how: [
    "Het echappementswiel probeert steeds te draaien, maar een palet van de hefboom staat in de weg van een tand en houdt hem tegen. Het grootste deel van elke zwaai raakt de onrust helemaal niets.",
    "Als de onrust tegen de klok in zwaait, loopt de rode pen op zijn rol in de kerf van de vork en slaat de hefboom om. Het bovenste palet glijdt van zijn tand af en het wiel is vrij. Een tand naast de rol vangt de vinger en duwt de onrust rond. Dan stopt het onderste palet het wiel.",
    "Bij de zwaai terug slaat de pen de hefboom de andere kant op. Het uiteinde van het onderste palet is schuin. Als de tand eraf glijdt, duwt de tand de hefboom en duwt de vork de pen. Zo wordt de onrust bij beide zwaaien geduwd, en wordt het wiel maar eenmaal per duw losgelaten. Probeer Zacht, dan Stug, en tel de slagen."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De opgerolde veer, de achterplaat, het aantal tanden en de maten zijn verzonnen. De onrust staat dichter bij het echappementswiel dan in de tekening, en de vinger op zijn rol is langer en recht, zodat een tand erbij kan. De twee pennen die de hefboom tegenhouden staan wel in de tekening. De aandrijfveer is weggelaten en zijn duw op het wiel is gelijkmatig verondersteld. De delen stoten en glijden langs elkaar zonder te wrijven, en alleen de onrust en het wiel worden een beetje afgeremd.",
  values: { " a min": " per min" },
  text: "G. P. Reeds octrooi-ankerechappement met hefboom voor horloges. De hefboom is zo toegepast in combinatie met het chronometerechappement dat de hele impuls die de onrust in de ene richting krijgt via de hefboom wordt overgebracht, en de hele impuls in de tegenovergestelde richting rechtstreeks naar het impulspalet van de chronometer, waarbij het echappementswiel per impuls van dat wiel slechts eenmaal wordt geblokkeerd en vrijgegeven."
});
