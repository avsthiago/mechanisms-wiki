M507.tr(234, {
  title: "Spillegang",
  lede: "Een kroonwiel met zaagtanden wordt door een gewicht rondgetrokken. Twee kleine klepjes op een schommelende staaf laten het maar één tand per keer verder gaan. Dit is de oudste soort echappement van een klok.",
  alt: "Een wiel ligt plat op een rechtopstaande as, met zaagtanden die als een kroon rechtop langs de rand staan. Een horizontale staaf loopt er net boven overheen, met twee platte klepjes die aan tegenover elkaar liggende kanten van het wiel in de tanden hangen. Een balk met aan elk uiteinde een gewicht zit dwars op een uiteinde van de staaf en laat hem heen en weer zwaaien.",
  parts: {
    wheel: { name: "Kroonwiel", note: "Zijn tanden staan rechtop langs de rand als de punten van een kroon. Een gewicht, dat niet is getoond, probeert het steeds te draaien. Kijk hoe de rode tand stap voor stap rondgaat." },
    verge: { name: "Staaf en klepjes", note: "De staaf heet de spil. Zijn twee klepjes, paletten genoemd, steken onder een hoek ten opzichte van elkaar uit en vangen de tanden aan tegenover elkaar liggende kanten van het wiel." },
    bar: { name: "Zwaaiende balk", note: "Een balk met een gewicht bij elk uiteinde, dwars aan de staaf vast. Hij maakt dat de staaf langzaam en gelijkmatig zwaait, zoals de onrust van een horloge." }
  },
  controls: { r: { label: "Gewichten op de balk, afstand tot de staaf", presets: { 30: "Dichtbij", 60: "Midden", 90: "Ver" } } },
  readouts: { beat: "Slagen", swing: "Zwaai" },
  how: [
    "Het gewicht trekt het kroonwiel rond. Een tand aan de ene kant van het wiel drukt op een klepje en duwt het weg. Dat draait de staaf, dus het klepje aan de andere kant zwaait omlaag in de tanden daar.",
    "Het eerste klepje zwaait ver genoeg voor zijn tand om voorbij het uiteinde te glippen. Het wiel springt vooruit, maar een tand aan de andere kant valt meteen op het tweede klepje. Tanden aan tegenover elkaar liggende kanten lopen de andere kant op, dus duwt deze tand de staaf de andere kant terug. Het wiel gaat zelfs een beetje terug terwijl de staaf vertraagt. Elke duw en glip is één slag, en het wiel kruipt voor elke twee slagen één tand verder.",
    "De balk met gewichten bepaalt hoe snel de staaf kan zwaaien. Gewichten ver naar buiten maken hem traag om te starten en te stoppen, dus komen de slagen langzamer en draait het wiel langzamer. Probeer Dichtbij, dan Ver, en tel de slagen."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown toont alleen het wiel en de staaf met zijn klepjes. De zwaaiende balk met zijn gewichten, de palen, de voet en de maten zijn verzonnen, en het gewicht dat het wiel draait is weggelaten. De wrijving die de zwaai gelijkmatig houdt, is een eenvoudige gok.",
  values: { " a min": " per min" },
  text: "Stelt een spillegang voor. Door de spil S te laten slingeren, krijgt het kroonwiel een onderbroken draaiende beweging."
});
