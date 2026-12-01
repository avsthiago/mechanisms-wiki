M507.tr(314, {
  title: "Chronometerechappement met anker",
  lede: "Een onrust zwaait heen en weer op een opgerolde veer en houdt de tijd bij. Een wippende hefboom met twee haken houdt het echappementswiel tussen de zwaaien in stil. Als de hefboom loslaat, duwt een tand van het wiel de onrust zelf, niet de hefboom.",
  alt: "Een wiel met puntige, scheve tanden. Rechts ervan wipt een rechtopstaande hefboom op een pen, met een gebogen stuk er dwars aan vast dat boven en onder eindigt in een haakvormige punt. De top van de hefboom eindigt in een kleine vork, vlak onder de as van een ronde rol rechtsboven. Een vinger steekt uit de rol naar de tanden van het wiel.",
  parts: {
    wheel: { name: "Echappementswiel", note: "De hoofdveer van het horloge, die je niet ziet, probeert het met de klok mee te laten draaien. Kijk naar de rode stip om te zien hoe het verder gaat met één lange en één korte stap." },
    anchor: { name: "Hefboom en paletten", note: "Eén stuk dat op een pen wipt. De twee haakvormige punten, paletten genoemd, houden om beurten een tand vast. Ze houden alleen vast. Het wiel duwt ze nooit voort. De top van de hefboom is een vork met een inkeping." },
    balance: { name: "Onrust", note: "Een wiel dat de ene kant op zwaait en dan de andere. De rol op zijn as draagt een pen die de vork bedient, en een vinger. Kijk hoe de rode vinger een duw van een tand krijgt." },
    spring: { name: "Onrustveer", note: "Een opgerold strookje, aan de buitenkant vast aan het frame en aan de binnenkant aan de onrust. Het trekt de onrust altijd terug naar het midden." }
  },
  controls: { spring: { label: "Onrustveer", options: { s: "Zacht", m: "Gemiddeld", h: "Stijf" } } },
  readouts: { beat: "Slagen", swing: "Uitslag" },
  how: [
    "Het echappementswiel probeert steeds te draaien, maar één palet van de hefboom staat in de weg van een tand en houdt die vast. Voor het grootste deel van elke zwaai raakt de onrust helemaal niets aan.",
    "Als de onrust tegen de klok in zwaait, loopt de pen op zijn rol in de inkeping van de vork en slaat de hefboom om. Het bovenste palet glijdt van zijn tand af en het wiel is vrij. Een tand vlak bij de rol vangt de rode vinger op en duwt die rond. Die duw houdt de onrust in beweging. Dan stopt het onderste palet het wiel.",
    "Bij de terugzwaai slaat de pen de hefboom weer om. Het wiel glipt maar een klein stukje, van het onderste palet naar het bovenste, en geeft geen duw. Zo krijgt de onrust één duw per twee slagen. Probeer Zacht, dan Stijf en tel de slagen."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De onrust met zijn opgerolde veer, de achterplaat, het aantal tanden en de maten zijn verzonnen. De twee pennen die de hefboom tegenhouden staan in de tekening. De vinger op de rol is hier recht en in de tekening gebogen. De hoofdveer is weggelaten en zijn duw op het wiel is steeds even groot. De onderdelen botsen en glijden zonder wrijving over elkaar, en alleen de onrust en het wiel worden een beetje afgeremd.",
  values: { " a min": " per min" },
  text: "Chronometerechappement met anker. Hierbij lijken de paletten A en B en de hefboom op die van het ankerechappement 296, maar deze paletten vergrendelen alleen het echappementswiel en geven geen impuls. De impuls wordt door de tanden van het echappementswiel rechtstreeks aan een palet C gegeven, dat aan de onrust vastzit."
});
