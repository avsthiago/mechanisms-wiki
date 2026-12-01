M507.tr(232, {
  title: "Opgetilde pal en getand wiel",
  lede: "Een lange handgreep schommelt op en neer. Als je hem optilt, gaat eerst een klein haakje, een pal, uit de tanden omhoog. Als je hem laat zakken, valt het haakje in een opening en trekt het wiel rond. Zo draait het wiel in stappen als je aan de handgreep schommelt.",
  alt: "Een groot getand wiel met vierkante tanden. Een hoge platte plaat staat rechtop boven het midden van het wiel. Een lange horizontale handgreep steekt naar rechts uit de plaat. Een dunne staaf stijgt van de handgreep naar een gebogen haak rechtsboven op het wiel. De punt van de haak zit tussen twee tanden.",
  parts: {
    wheel: { name: "Palrad", note: "Een wiel met vierkante tanden, een palrad genoemd. Het beweegt alleen als de haak een tand duwt. De donkere streep laat zien hoe ver het is gedraaid." },
    arm: { name: "Handgreep", note: "De lange handgreep waaraan je schommelt. Hij zit met een pen aan de plaat en kan een beetje kantelen voordat hij de plaat meeneemt." },
    plate: { name: "Plaat en staaf", note: "De hoge plaat draait op de eigen as van het wiel. De staaf verbindt de handgreep met de haak, dus kantelen van de handgreep tilt de haak op of laat hem zakken." },
    pawl: { name: "Pal", note: "De gebogen haak, scharnierend aan de top van de plaat. Kijk naar de tand aan zijn uiteinde: hij tilt uit een opening, rijdt over de tanden, valt in een opening en trekt." }
  },
  controls: { swing: { label: "Zwaai van de handgreep", unit: "°", presets: { 20: "Te kort", 30: "Precies goed", 50: "Wijd" } } },
  speed: { label: "Zwaaien", unit: " per min" },
  readouts: { arm: "Handgreep", wheel: "Wiel" },
  how: [
    "Schommel de handgreep op en neer. Hij zit met een pen aan een hoge plaat die op dezelfde as draait als het wiel. Aan de top van de plaat rust een gebogen haak, de pal, met zijn punt tussen twee tanden.",
    "Als je de handgreep optilt, kantelt hij eerst een beetje op zijn pen. De staaf tilt dan de punt uit de opening. Verder tillen zwaait de hele plaat terug, en de haak rijdt over de tanden. Als je de handgreep laat zakken, kantelt hij eerst terug en valt de punt in een opening. Verder zakken sleept de plaat en het wiel vooruit.",
    "Probeer een korte zwaai. De handgreep kantelt en de haak tilt, maar de plaat zwaait nooit ver genoeg om de volgende opening te bereiken, dus het wiel beweegt niet. Probeer de middelste zwaai en dan een wijde, en kijk hoe het wiel bij elke zwaai meer tanden verder gaat."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De pennen, de aanslagen die beperken hoe ver de handgreep kantelt, het bord, de voet, de maten en het aantal tanden zijn verzonnen. De vierkante tand aan het uiteinde van de haak is ook verzonnen. Ze zijn zo gekozen dat de tand echt vrij van de tanden tilt, terugreist en in een opening valt. De tekening toont twee staven. Hier is er een. Het wiel wordt tussen de duwen door stilgehouden, zoals een beetje wrijving dat in een echte machine zou doen.",
  values: { " teeth": " tanden", " tooth": " tand" },
  text: "Onderbroken draaiende beweging wordt aan het getande wiel gegeven door de arm B te laten trillen. Als de arm B wordt opgetild, wordt de pal C uit de ruimte tussen de tanden van het wiel getild, en, terwijl hij achterwaarts over de omtrek reist, valt hij bij het laten zakken van de arm weer tussen twee tanden en trekt het wiel met zich mee."
});
