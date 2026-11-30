M507.tr(305, {
  title: "Echappement met één pen",
  lede: "De meeste echappementswielen hebben veel tanden. Dit is een piepklein schijfje met één pen, niet in het midden. Het schijfje draait een halve slag bij elke zwaai van de slinger, en de pen geeft de slinger onderweg een duw.",
  alt: "Een platte slinger in de vorm van een peer, smal bovenaan waar hij aan een pen hangt en breder lager. In het brede deel zit een opening. In de opening staan twee vierkante blokken, een in de linkerbovenhoek en een in de rechteronderhoek. Achter de opening zit een klein schijfje met één pen vlak bij de rand, en de pen zit tussen de twee blokken. Twee ronde gewichten zitten vlak onder aan de plaat, en daaronder hangt een staaf met een gewicht.",
  parts: {
    wheel: { name: "Schijf en pen", note: "Een gewicht, dat je niet ziet, probeert het kleine schijfje tegen de klok in te laten draaien. De rode pen steekt uit het vlak, ver van het midden. Kijk hoe de pen telkens een halve slag rondgaat." },
    pallets: { name: "Paletten", note: "Twee blokken vast in de opening van de slinger. Elk heeft een vlak vlak, waar de pen op rust, en een rechtopstaand vlak, waar de pen tegenaan duwt." },
    pend: { name: "Slinger", note: "Een platte plaat die op de pen bovenaan zwaait en de twee paletten draagt. De lengte bepaalt hoe snel hij zwaait." }
  },
  controls: { len: { label: "Lengte van de slinger", presets: { "350": "Kort", "400": "Gemiddeld", "450": "Lang" } } },
  readouts: { beat: "Slagen", swing: "Uitslag" },
  how: [
    "Het schijfje probeert steeds tegen de klok in te draaien. De pen zit rechts op de schijf en wil omhoog, maar wordt tegengehouden onder het vlakke vlak van het bovenste palet. De slinger zwaait verder en het vlakke vlak glijdt gewoon over de pen. Het schijfje staat muisstil.",
    "Als de slinger naar links zwaait, glijdt de hoek van het bovenste palet van de pen af. De pen kan nu over de top van zijn cirkel. Onderweg drukt hij op het rechtopstaande vlak van het palet en duwt de slinger nog verder naar links. Een halve slag later komt de pen links omlaag en landt hij op het vlakke vlak van het onderste palet. Bij de terugzwaai glijdt dat palet weg, gaat de pen eronderdoor en duwt hij de slinger naar rechts.",
    "De slinger bepaalt het tempo, en het schijfje draait een halve slag per slag. Een lange slinger zwaait langzamer, dus de slagen komen verder uit elkaar. Probeer Kort, dan Lang en tel de slagen."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening en beschrijving. De vorm van de twee paletten is uit zijn woorden afgeleid, als gewone blokken met één vlak en één rechtopstaand vlak. De vlakke vlakken zijn heel licht gebogen, als stukken van cirkels rond de pen bovenaan, zodat de rustende pen niet beweegt. De staaf en het gewicht onder de plaat, de achterplaat, de basis en de maten zijn verzonnen. De twee ronde stukken onderaan de plaat zijn bedoeld als gewichten. Het gewicht dat het schijfje laat draaien is weggelaten en de trek ervan is steeds even groot. De pen glijdt zonder wrijving over de paletten, en alleen de slinger en het schijfje worden een beetje afgeremd.",
  values: { " a min": " per min" },
  text: "Een slingerechappement met één pen. Het echappementswiel is een heel klein schijfje met een enkele excentrische pen; het maakt een halve omwenteling bij elke slag van de slinger en geeft de impuls op de rechtopstaande vlakken van de paletten, waarvan de horizontale vlakken dode vlakken zijn. Dit kan ook voor horloges worden aangepast."
});
