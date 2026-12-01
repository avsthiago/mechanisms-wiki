M507.tr(230, {
  title: "Twee krukken onder een rechte hoek",
  lede: "Twee assen draaien samen omdat lange schakels hun krukken verbinden. Er zijn twee paren schakels, een kwartslag uit elkaar. Als het ene paar geen trek heeft, heeft het andere paar zijn volle trek, dus de assen blijven nooit steken.",
  alt: "Twee evenwijdige assen, de een boven de ander. Elk heeft een kruk aan het verre uiteinde en een schijf aan het nabije uiteinde. Een lange schakel verbindt de twee krukken en een tweede schakel verbindt de twee schijven.",
  parts: {
    drive: { name: "Aandrijfas", note: "De bovenste as. Hij draagt een kruk aan het verre uiteinde en een schijf aan het nabije uiteinde." },
    driven: { name: "Aangedreven as", note: "De onderste as. Hij wordt door de schakels gedraaid en blijft altijd in de pas met de bovenste." },
    link: { name: "Schakels", note: "Een staaf verbindt de twee verre krukken en een verbindt de twee schijven. Elke staaf blijft rechtop en glijdt in een cirkel rond." },
    pin: { name: "Krukpennen", note: "Ze verbinden de schakels met de krukken en schijven. Kijk hoe ze een kwartslag uit elkaar rondgaan." }
  },
  controls: { ang: { label: "Hoek tussen de twee paren", unit: "°", presets: { 0: "Zelfde hoek", 45: "Halverwege", 90: "Rechte hoek" } } },
  readouts: { far: "Verre schakel trekt", near: "Nabije schakel trekt" },
  how: [
    "Kijk naar de twee lange schakels. De krukken zijn even lang en de schakels zijn zo lang als de afstand tussen de assen. Dus elke schakel blijft rechtop terwijl hij rondgaat, en de onderste as draait precies mee met de bovenste.",
    "Een schakel kan een kruk niet draaien als de kruk recht langs hem wijst. Dat is een dood punt. De verre kruk en de nabije schijf staan een kwartslag uit elkaar. Als de ene schakel op een dood punt is, trekt de andere met zijn volle kracht. De aanduidingen laten zien hoe hard elke schakel kan trekken.",
    "Probeer de hoekregelaar. Bij een rechte hoek wisselen de twee aanduidingen elkaar af, en is er altijd een sterk. Zet de hoek op gelijk en beide zakken tegelijk naar niets. Daarom heeft Brown geen zwaar wiel nodig om de assen over het dode punt te helpen."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown tekent de assen in de lucht, dus er zijn geen lagers getekend. De twee lange schakels zijn getoond als platte staven voor de krukken en de schijven. Alle maten zijn verzonnen. De aanduidingen van de trek laten zien hoeveel van elke kruk dwars op zijn schakel staat, als aandeel van het beste. Brown toont alleen rechte hoeken, en de regelaar is toegevoegd.",
  text: "Draaiende beweging in dezelfde. De drijfstangen zijn zo geplaatst dat wanneer het ene paar verbonden schakels over het dode punt is, of aan het uiteinde van zijn slag, het andere onder een rechte hoek staat. Zo is een voortdurende beweging verzekerd zonder vliegwiel."
});
