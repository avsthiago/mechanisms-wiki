M507.tr(402, {
  title: "Guernseys echappement met twee onrusten",
  lede: "Een horloge houdt de tijd bij met een onrust die heen en weer zwaait. Een plotselinge schok kan de onrust sneller of langzamer maken. Dit horloge heeft twee onrusten die altijd tegengesteld zwaaien. Een schok die de ene helpt, hindert de andere dus evenveel.",
  alt: "Een klein wiel met zaagtanden rechtsonder. Ernaast wipt een stuk met twee haakvormige punten op een pen. Een hefboom die aan dat stuk vastzit reikt naar boven en naar links en eindigt in een gebogen staaf met fijne tanden aan beide randen. Twee grote ringen overlappen elkaar achter de staaf. Elke ring heeft een klein tandwiel op zijn as. Het ene kleine tandwiel grijpt in de binnenrand van de staaf en het andere in de buitenrand.",
  parts: {
    wheel: { name: "Echappementswiel", note: "De aandrijfveer van het horloge, niet getoond, probeert het steeds met de klok mee te draaien. Kijk naar de rode stip om te zien dat het bij elke slag een halve tand verder gaat." },
    anchor: { name: "Anker en hefboom", note: "Eén stuk dat op een pen wipt. De twee haakvormige punten, paletten genoemd, vangen om de beurt een tand. De lange hefboom eindigt in een gebogen staaf met tanden aan de binnenrand van de ene helft en de buitenrand van de andere." },
    bal1: { name: "Bovenste onrust", note: "Een wiel dat de ene kant op zwaait en dan de andere. Het kleine tandwiel op zijn as grijpt in de binnentanden van de gebogen staaf, dus het draait dezelfde kant op als de hefboom. Kijk naar zijn rode stip." },
    bal2: { name: "Onderste onrust", note: "Hetzelfde als de bovenste onrust, maar zijn kleine tandwiel grijpt in de buitentanden van de gebogen staaf. Hij draait dus altijd de tegenovergestelde kant op. Kijk naar zijn rode stip." },
    spring: { name: "Spiraalveren", note: "Twee opgerolde stroken, een voor elke onrust. Het buitenste uiteinde zit vast aan het frame en het binnenste aan de onrust. Ze trekken de onrusten altijd terug naar het midden." }
  },
  controls: { spring: { label: "Spiraalveren", options: { s: "Zacht", m: "Middel", h: "Stug" } } },
  readouts: { beat: "Slagen", up: "Zwaai van de onrust" },
  how: [
    "Het echappementswiel probeert steeds te draaien. Een palet van het anker staat in de weg van een tand en houdt hem vast. Als het anker wipt, komt dat palet vrij. De tand glijdt van zijn schuine uiteinde en geeft het anker een kleine duw. Dan vangt het andere palet de volgende tand.",
    "De hefboom zit vast aan het anker, dus hij wipt ook. De gebogen staaf aan zijn uiteinde is een stuk van een tandwiel met tanden aan beide randen. De bovenste onrust heeft zijn kleine tandwiel binnen de bocht en de onderste onrust heeft het buiten de bocht. Als de staaf zwaait, wordt het ene kleine tandwiel met de klok mee gedraaid en het andere tegen de klok in.",
    "Denk nu aan een schok die het hele horloge draait. Die probeert beide onrusten dezelfde kant op te draaien. Maar de tanden laten ze alleen tegengesteld draaien, dus de twee duwen heffen elkaar op en het horloge houdt zijn tempo. De veren bepalen dat tempo. Probeer Zacht, dan Stug, en tel de slagen."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De opgerolde veren, de achterplaat, het aantal tanden en de maten zijn verzonnen. De tekening toont de vorm van de paletten niet, dus het zijn de gewone soort met een ronde vangvlak en een schuin uiteinde. De aandrijfveer is weggelaten en zijn duw op het wiel is gelijkmatig verondersteld. De hefboom, de tanden en de twee onrusten worden als één lichaam gezien dat samen zwaait. De delen glijden langs elkaar zonder te wrijven, en alleen dat lichaam en het wiel worden een beetje afgeremd.",
  values: { " a min": " per min" },
  text: "G. O. Guernseys octrooi-echappement voor horloges. In dit echappement worden twee onrusten gebruikt, aangedreven door dezelfde kracht maar oscillerend in tegengestelde richtingen, om het effect van elke plotselinge schok op een horloge of tijdmeter tegen te gaan. De schok die de beweging van het ene wiel zou versnellen, zou de beweging van het andere vertragen. Het anker, A, is bevestigd aan de hefboom, B, die aan zijn uiteinde een binnenste en een buitenste getand segment heeft, waarvan elk ingrijpt op het rondsel van de onrusten."
});
