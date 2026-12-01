M507.tr(105, {
  title: "Schroefpers",
  lede: "Een grote schroef draait in een vaste moer en schuift omlaag terwijl hij draait. Hij draagt een zwaar blok, de ram genoemd, omlaag op een stuk metaal en perst het plat. Persen zoals deze slaan munten en medailles.",
  alt: "Een sterk frame in de vorm van een letter C staat op een voet. Een dikke schroef loopt omlaag door een ring in de bovenarm. Een lange staaf met aan elk uiteinde een bal zit dwars op de bovenkant van de schroef, en een rond blok hangt aan zijn voet boven een platte schijf.",
  parts: {
    bar: { name: "Staaf en ballen", note: "De staaf is de handgreep. De zware ballen aan de uiteinden houden hem in beweging zodra hij gaat, zodat hij hard duwt." },
    screw: { name: "Schroef", note: "Een dikke schroef met een spiraalvormige draad. Hij loopt door een vaste moer in het frame, dus elke omwenteling brengt hem één draadstap omlaag." },
    ram: { name: "Ram", note: "Een zwaar rond blok aan de voet van de schroef. Kijk hoe hij recht omlaag glijdt en het stuk metaal platperst." },
    die: { name: "Bed en plaatje", note: "Het platte blok dat niet beweegt, en de schijf metaal die erop ligt. De ram drukt het plaatje tegen het bed." }
  },
  controls: { pitch: { label: "Schroefdraad", options: { f: "Fijn", c: "Grof" } } },
  readouts: { t: "Schroef", h: "Hoogte van de ram" },
  how: [
    "Duw de staaf rond. De schroef draait mee. Zijn draad loopt in een moer die vast in het frame zit, dus de schroef kan niet zomaar rondtollen. Hij moet langs de moer omlaag reizen, één draadstap per omwenteling.",
    "De ram zit aan de voet van de schroef, dus hij gaat recht omlaag zonder te draaien. Hij stopt op het plaatje en perst het plat. Dan wordt de staaf teruggezwaaid en tilt de schroef de ram weer omhoog. De staaf is lang, dus een kleine duw op de ballen geeft een heel grote duw op het plaatje.",
    "De ram gaat altijd dezelfde afstand omlaag. Probeer Fijn, dan Grof. Tel hoeveel omwentelingen de schroef elke keer nodig heeft, en kijk naar de afstand tussen de draden."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Het frame, het voetstuk, het bed en het plaatje, de afmetingen en de afstand tussen de draden zijn verzonnen. Brown tekent de staaf heen en weer zwaaiend, hier draait hij rond en terug zodat de omwentelingen te tellen zijn. De grove draad heeft twee draden naast elkaar. Een geleider in het frame is toegevoegd zodat de ram rechtop blijft.",
  values: { " turns": " omwentelingen" },
  text: "Schroefstempelpers. Rechtlijnige beweging uit cirkelvormige beweging."
});
