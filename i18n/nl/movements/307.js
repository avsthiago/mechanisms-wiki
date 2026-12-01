M507.tr(307, {
  title: "Echappement met drie benen en stops",
  lede: "Een gewicht probeert een wiel met drie lange tanden te laten draaien. Twee kleine stops aan de slinger vangen om beurten een lange tand op en houden het wiel stil. Elke keer dat een stop loslaat, geeft een korte tand vlak bij de naaf de slinger een duwtje.",
  alt: "Het onderste deel van een slinger, gevormd als een fles met een lange opening dwars erdoor. Ervoor zit een wiel met drie lange dunne tanden. De punt van de linkertand zit onder een klein blokje aan de slinger, en rechts zit een tweede blokje op dezelfde hoogte. Bij de naaf zitten drie korte tanden, met een klein blokje er vlak boven en nog een vlak eronder.",
  parts: {
    wheel: { name: "Echappementswiel", note: "Een gewicht, dat je niet ziet, probeert het met de klok mee te laten draaien. Het heeft drie lange tanden die door de stops worden opgevangen, en drie korte tanden bij de naaf die de duw geven. Kijk naar de rode tand." },
    pallet: { name: "Paletten", note: "Twee kleine blokjes aan de slinger, een boven de naaf en een eronder. Een korte tand duwt tegen een ervan telkens als het wiel loskomt." },
    stop: { name: "Stops", note: "Twee hogere blokjes aan de slinger, een aan elke kant. Ze vangen om beurten de punt van een lange tand op en houden het wiel stil." },
    pend: { name: "Slinger", note: "Hij hangt aan een pen en draagt de stops en de paletten. De as van het wiel loopt door zijn lange opening. De lengte bepaalt hoe snel hij zwaait." }
  },
  controls: { len: { label: "Lengte van de slinger", presets: { "350": "Kort", "385": "Gemiddeld", "420": "Lang" } } },
  readouts: { beat: "Slagen", swing: "Uitslag" },
  how: [
    "Het wiel probeert met de klok mee te draaien. De punt van een lange tand wordt door een stop aan de slinger opgevangen, dus het wiel staat stil. Het vlak van de stop is een stuk van een cirkel rond de pen van de slinger. De stop kan dus langs de punt glijden zonder het wiel te bewegen.",
    "Als de slinger door het midden zwaait, glijdt de stop van de punt af en komt het wiel los. Een korte tand bij de naaf loopt tegen een palet en duwt het de kant op waar de slinger al heen gaat. Die duw houdt de slinger in beweging. Dan glipt de korte tand voorbij en landt de volgende lange tand op de andere stop. Bij de terugzwaai krijgt het andere palet de duw.",
    "De slinger bepaalt het tempo. Een lange slinger zwaait langzamer, dus de slagen komen verder uit elkaar. Probeer Kort, dan Lang en tel de slagen."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De bovenkant van de slinger, het gewicht, de achterplaat en de maten zijn verzonnen. De slinger is hier veel korter dan een echte zou zijn. Daarom staan de twee stops schuin, waar de tekening ze recht laat zien, en zijn de lange tanden aan het eind naar voren gebogen, zodat alleen hun punten de stops raken. In de tekening zijn de tanden recht. Het gewicht dat het wiel laat draaien is weggelaten en de trek ervan is steeds even groot. De tanden glijden zonder wrijving over de stops en paletten, en alleen de slinger en het wiel worden een beetje afgeremd.",
  values: { " a min": " per min" },
  text: "Een variant van het voorgaande met lange stoptanden D en E. A en B zijn de paletten."
});
