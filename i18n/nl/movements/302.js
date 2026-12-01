M507.tr(302, {
  title: "Echappement met onrust",
  lede: "Een gewicht trekt een wiel met zaagtanden rond. Twee kleine plaatjes op een heen en weer wippende staaf vangen de tanden om beurten op, zodat het wiel stap voor stap draait. Aan de staaf zit een balk met aan elk uiteinde een zware bal. Die remt het wippen af.",
  alt: "Een brede band, van opzij gezien, met een rij zaagtanden langs de bovenrand, staand op een rechtopstaande as. Vlak boven de tanden wijst een staaf recht naar jou, van voren gezien als een klein cirkeltje. Twee korte platte plaatjes spreiden vanaf de staaf naar beneden, als een omgekeerde letter V. Het ene reikt naar de tanden aan de voorkant, het andere naar de tanden aan de achterkant. Achter de band zit een lange balk dwars op de staaf, met een grote bal aan elk uiteinde.",
  parts: {
    wheel: { name: "Kroonwiel", note: "De tanden staan rond de rand omhoog, als de punten van een kroon. Een gewicht, dat je niet ziet, probeert het te laten draaien. De tanden vlak bij jou bewegen naar rechts. Kijk hoe de rode tand stap voor stap rondgaat." },
    verge: { name: "Staaf met paletten", note: "De staaf ligt over de bovenkant van het wiel en wipt heen en weer. Een plat plaatje hangt in de tanden aan de voorkant en het andere in de tanden aan de achterkant. De plaatjes heten paletten." },
    balance: { name: "Onrust", note: "Een balk met een bal aan elk uiteinde, vast op de staaf. Hij is zwaar en komt traag op gang en staat traag stil. Daardoor duurt elke slag even." }
  },
  controls: { rb: { label: "Ballen op de balk", presets: { "60": "Dicht bij de staaf", "80": "Halverwege", "100": "Aan de uiteinden" } } },
  readouts: { beat: "Slagen", swing: "Uitslag" },
  how: [
    "Je kijkt langs de wippende staaf. Het gewicht trekt het kroonwiel rond, dus de tanden vlak bij jou bewegen naar rechts en de tanden aan de achterkant naar links. Een tand aan de voorkant drukt op het voorste palet en duwt het opzij. Daardoor draait de staaf, en het achterste palet zwaait omlaag tussen de tanden aan de achterkant.",
    "Het voorste palet zwaait omhoog tot de tand onder het uiteinde wegglipt. Het wiel springt vooruit, maar meteen landt een tand aan de achterkant op het achterste palet. Die tand duwt de staaf de andere kant op. De zware onrust stopt niet meteen, dus even duwt het palet het wiel zelfs achteruit. Elke duw en elke glip is één slag, en het wiel schuift per twee slagen één tand op.",
    "Niets trekt de onrust terug naar het midden. Alleen zijn gewicht bepaalt het tempo. Staan de ballen ver naar buiten, dan is de onrust moeilijker te draaien, dus de slagen komen verder uit elkaar. Probeer Dicht bij de staaf, dan Aan de uiteinden en tel de slagen."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening en beschrijving. Brown laat de band met tanden van opzij zien, de twee paletten en de onrust. De palen, de basis en de maten zijn verzonnen, en het gewicht dat het wiel laat draaien is weggelaten. De paletten staan verder uit elkaar dan Brown ze tekent en de tanden zijn groter, met kleine platte toppen, zodat elke tand op tijd wordt gevangen. De ballen langs de balk laten schuiven is verzonnen, al werden oude klokken van dit soort op een vergelijkbare manier afgesteld. De aanraking van tanden en paletten is uitgerekend in het platte aanzicht van voren. De onderdelen glijden zonder wrijving over elkaar, en de wrijving die de zwaai gelijkmatig houdt is een eenvoudige gok.",
  values: { " a min": " per min" },
  text: "Echappement met onrust. C is de onrust; A en B zijn de paletten; en D is het echappementswiel."
});
