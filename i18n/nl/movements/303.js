M507.tr(303, {
  title: "Dode-slag slingerechappement",
  lede: "Een gewicht probeert het tandwiel van een klok te laten draaien. Twee paletten op een wippend frame laten bij elke zwaai van de slinger één tand door. Tussen de stappen staat het wiel volkomen stil en wordt het nooit teruggeduwd. Daarom heet het dode-slag, en daarom loopt de klok goed.",
  alt: "Een wiel met korte, stompe tanden rondom en vier spaken. Boven het wiel zit een pen. Twee rechte armen spreiden vanaf de pen naar beneden, een naar elke kant, als een omgekeerde letter V. Elke arm eindigt in een klein gebogen blokje dat naar de tanden toe draait. Vanaf dezelfde pen hangt een slinger, langs de voorkant van het wiel naar beneden.",
  parts: {
    wheel: { name: "Echappementswiel", note: "Een gewicht, dat je niet ziet, probeert het met de klok mee te laten draaien. Kijk naar de rode tand. Hij zet een stap vooruit en staat dan muisstil." },
    anchor: { name: "Paletframe", note: "Twee armen die aan de pen bovenaan hangen en met de slinger meewippen. Het gebogen blokje aan het eind van elke arm is een palet. De twee paletten vangen om beurten een tand op." },
    pend: { name: "Slinger", note: "Vast op het paletframe en zwaait ermee mee. De lengte bepaalt hoe snel het frame wipt." }
  },
  controls: { len: { label: "Lengte van de slinger", presets: { "270": "Kort", "310": "Gemiddeld", "350": "Lang" } } },
  readouts: { beat: "Slagen", swing: "Uitslag" },
  how: [
    "Het gewicht probeert het wiel met de klok mee te draaien. De punt van een tand komt op het gebogen vlak van een palet te liggen en rust daar. Het wiel kan niet verder.",
    "Elk rustvlak is een stuk van een cirkel rond de pen bovenaan. Bij het linkerpalet is dat de buitenkant en bij het rechterpalet de binnenkant. Als het frame wipt, glijdt het vlak dus langs de tand zonder hem terug te duwen of vooruit te laten kruipen. Het wiel blijft muisstil. Als het eind van het vlak wegglijdt, loopt de tand langs het korte schuine uiteinde en duwt het palet opzij. Die duw houdt de slinger in beweging. Dan landt een tand aan de andere kant op het andere palet.",
    "De slinger bepaalt het tempo. Een lange slinger zwaait langzamer, dus de slagen komen verder uit elkaar. Probeer Kort, dan Lang en tel de slagen."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening en beschrijving. De achterplaat, de basis, het gewicht van de slinger en de maten zijn verzonnen. De tanden zijn wiggen met een smalle platte top, waar Brown vierkante pennen tekende, en de paletten zijn slanker, zodat een palet ruimte heeft om tussen twee tanden te vallen. Brown tekent de slinger twee keer, recht omlaag en opzij gezwaaid. Hier is het één slinger die zwaait. Hij hangt aan de voorkant, zodat je hem kunt zien. Het gewicht dat het wiel laat draaien is weggelaten en de trek ervan is steeds even groot. De tanden glijden zonder wrijving over de paletten, en alleen de slinger en het wiel worden een beetje afgeremd.",
  values: { " a min": " per min" },
  text: "Een dode-slag slingerechappement. Het binnenvlak van het palet E en het buitenvlak van D liggen concentrisch met de as waarop de paletten trillen, en daarom is er geen terugslag."
});
