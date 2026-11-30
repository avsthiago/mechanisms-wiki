M507.tr(313, {
  title: "Chronometerechappement met veerblokkering",
  lede: "Dit is het echappement van een scheepschronometer, een heel nauwkeurige klok die vroeger werd gebruikt om de plaats van een schip op zee te bepalen. Een kleine stop op een veerkrachtige hefboom houdt het echappementswiel vast. De onrust maakt het even vrij, krijgt één duw en zwaait dan weer vanzelf.",
  alt: "Een wiel met zaagtanden. Erboven rechts zit een ronde rol met een klein blokje dat eruit steekt, op de as van een zwaaiende onrust. Een lange dunne hefboom staat rechtop rechts van het wiel, vast in een blok aan zijn voet. Een kleine stop op de hefboom vangt een tand op. Een tweede, dunner strookje ligt langs de hefboom, gaat onder een haak aan het bovenuiteinde door en reikt bijna tot de as van de onrust.",
  parts: {
    wheel: { name: "Echappementswiel", note: "De hoofdveer, die je niet ziet, probeert het met de klok mee te laten draaien. Kijk naar de rode stip om te zien hoe het één tand tegelijk opschuift." },
    detent: { name: "Hefboom en stop", note: "Een veerkrachtige hefboom, vast aan zijn voet. De kleine stop aan zijn zijkant blokkeert één tand van het wiel. Een haak aan zijn bovenuiteinde reikt over de dunne veer." },
    thin: { name: "Passeerveer", note: "Een zwak strookje, vast op de hefboom. Het uiteinde steekt voorbij de haak uit. Als het naar de hefboom wordt geduwd, neemt het de hefboom mee. Als het de andere kant op wordt geduwd, buigt het alleen." },
    balance: { name: "Onrust", note: "Een wiel dat de ene kant op zwaait en dan de andere. Op zijn as zitten een grote rol met een blokje waar het wiel tegen duwt, en een klein stiftje dat de passeerveer wegtikt." },
    spring: { name: "Onrustveer", note: "Een opgerold strookje, aan de buitenkant vast aan het frame en aan de binnenkant aan de onrust. Het trekt de onrust altijd terug naar het midden." }
  },
  controls: { spring: { label: "Onrustveer", options: { s: "Zacht", m: "Gemiddeld", h: "Stijf" } } },
  readouts: { beat: "Slagen", swing: "Uitslag" },
  how: [
    "Het echappementswiel probeert steeds te draaien. Eén tand rust op de kleine stop van de hefboom, dus het wiel kan niet bewegen. Voor het grootste deel van zijn zwaai raakt de onrust helemaal niets aan.",
    "Als de onrust tegen de klok in zwaait, grijpt het stiftje vlak bij zijn as het uiteinde van de passeerveer en drukt het tegen de haak. De hefboom moet dan ook bewegen, en de stop laat zijn tand los. Het wiel springt vooruit. Een andere tand, die naast de grote rol wacht, loopt tegen het blokje op de rol en geeft de onrust een duw. De hefboom veert op tijd terug om de volgende tand op te vangen.",
    "Bij de terugzwaai buigt het stiftje de passeerveer alleen weg van de hefboom en glipt voorbij. Er komt niets los, dus het wiel schuift per twee slagen één tand op. De onrustveer bepaalt het tempo. Probeer Zacht, dan Stijf en tel de slagen."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De onrust met zijn opgerolde veer, de achterplaat, het aantal tanden en de maten zijn verzonnen. De hefboom is hier recht en in de tekening gebogen, en de passeerveer wijst recht naar de as van de onrust. Beide veren zijn getoond als stijve strookjes op scharnieren, de hefboom aan zijn voet en de passeerveer bij de haak, in plaats van over hun lengte te buigen. De hoofdveer is weggelaten en zijn duw op het wiel is steeds even groot. De onderdelen botsen en glijden zonder wrijving over elkaar, en alleen de onrust en het wiel worden een beetje afgeremd.",
  values: { " a min": " per min" },
  text: "Chronometerechappement, in de vorm zoals die nu algemeen wordt gemaakt. Als de onrust in de richting van de pijl draait, drukt de tand V op de spil de passeerveer tegen de hefboom, drukt de hefboom opzij en haalt de blokkering van de tand van het echappementswiel. Als de onrust terugkeert, drukt de tand V de passeerveer opzij en gaat erlangs zonder de hefboom te bewegen, die dan tegen de stop E rust. P is het enige palet waarop impuls wordt gegeven."
});
