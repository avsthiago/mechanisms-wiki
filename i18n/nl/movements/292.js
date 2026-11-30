M507.tr(292, {
  title: "Stiftenechappement",
  lede: "Dit echappement is gemaakt voor grote klokken, zoals de klok in een toren. Kleine stiften steken uit beide kanten van een wiel. Twee paletten op een zwaaiend frame, een voor het wiel en een erachter, laten de stiften een voor een door.",
  alt: "Een groot wiel met een ring kleine stiften op zijn rand, aan beide zijden. Een pen hoog boven het wiel draagt twee lange armen die omlaag reiken naar de rechterrand van het wiel. Elke arm eindigt in een kort gebogen blok, een voor de rand en een erachter. Een slinger hangt aan dezelfde pen.",
  parts: {
    wheel: { name: "Stiftenwiel", note: "Een gewicht, niet getoond, probeert het steeds rechtsom te draaien. Het heeft dezelfde ring stiften aan de voorkant en de achterkant. Kijk naar de rode stift om te zien hoe het verder gaat." },
    arms: { name: "Paletarmen", note: "Twee armen die aan elkaar vastzitten en zwaaien op de pen bovenaan. Het blok aan het eind van elke arm is een palet. Een werkt op de voorste stiften en de andere op de achterste." },
    pend: { name: "Slinger", note: "Vast aan de paletarmen en zwaait ermee mee. Zijn lengte bepaalt hoe snel ze schommelen." }
  },
  controls: { len: { label: "Lengte van de slinger", presets: { "220": "Kort", "280": "Middel", "340": "Lang" } } },
  readouts: { beat: "Slagen", swing: "Zwaai" },
  how: [
    "Het wiel probeert altijd te draaien. Een stift loopt tegen het gebogen vlak van een palet en rust daar, dus het wiel kan niet bewegen.",
    "De paletten zwaaien met de slinger mee. Elk gebogen vlak is een deel van een cirkel om de pen bovenaan. Dus het palet kan onder een rustende stift door glijden zonder het wiel terug te duwen of vooruit te laten kruipen. Als het eind van het vlak onder de stift vandaan glijdt, loopt de stift langs het schuine eind omlaag en duwt het palet opzij. Die duw houdt de slinger gaande. Het wiel gaat een stukje verder, tot een stift aan zijn andere kant op het andere palet landt.",
    "De slinger bepaalt het tempo. Een lange slinger zwaait langzamer, dus de slagen liggen verder uit elkaar en het wiel draait langzamer. Probeer Kort en dan Lang, en tel de slagen."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening, die een deel van het wiel en de twee paletten toont. De rest van het wiel, de slinger, de achterplaat en de maten zijn verzonnen. De stiften zijn hier half rond. De slinger hangt voor, zodat hij te zien is. Het gewicht dat het wiel laat draaien is weggelaten en zijn trek wordt als constant genomen. De stiften glijden zonder wrijving over de paletten en alleen de slinger en het wiel worden een beetje afgeremd.",
  values: { " a min": " per min" },
  text: "Stiftenechappement, gebruikt in grote klokken. Het ene palet B werkt voor het wiel en het andere erachter. De stiften zijn op dezelfde manier geplaatst en rusten afwisselend op het voorste of achterste palet. Omdat de kromming van de paletten een boog is die uit F is beschreven, is dit een rust- of dode-slag-echappement."
});
