M507.tr(389, {
  title: "Krik met excentriek",
  lede: "Een krik om zware dingen beetje bij beetje op te tillen. Elke zwaai van het handvat duwt een getande staaf een tand omhoog. Een tweede haak, de keerpal, houdt de staaf omhoog terwijl het handvat terugzwaait.",
  alt: "Een hoge standaard, doormidden getekend, met een staande staaf die in een gleuf in zijn midden schuift. De staaf heeft zaagtanden aan zijn rechterrand en een kom bovenop. Rechts draagt een ronde schijf op een as een gebogen arm waarvan de punt onder een tand zit. Erboven rust een kleine gebogen keerpal ook tegen de tanden.",
  parts: {
    stand: { name: "Handvat en schijf", note: "Het handvat draait een as. De ronde schijf zit buiten het midden op de as vast, dus hij wiebelt op en neer. Deze schijf buiten het midden heet een excentriek." },
    bar: { name: "Getande staaf", note: "Schuift omhoog in de gleuf van de standaard en draagt de last in zijn kom. Kijk hoe de rode tand omhoog klimt." },
    pawl: { name: "Pal", note: "Een ring rond de schijf met een gebogen arm. De punt duwt onder een tand tegelijk omhoog. Een haak die zo duwt heet een pal." },
    stop: { name: "Keerpal", note: "Draait op een vaste pen. Hij glijdt omhoog over de tanden en valt onder een tand, zodat de staaf niet terug kan zakken." }
  },
  controls: { swing: { label: "Zwaai van het handvat", options: { "35": "Kort", "75": "Lang" } } },
  speed: { label: "Snelheid van het handvat", unit: " per min" },
  readouts: { n: "Halen", y: "Opgetild" },
  how: [
    "Zwaai het handvat omhoog en de schijf tilt zijn ring en de gebogen arm op. De punt van de arm zit onder een tand, dus de staaf en zijn last gaan ook omhoog. Bijna bovenaan glijdt de keerpal langs een tand.",
    "Zwaai het handvat omlaag en de arm zakt. Nu zou de staaf ook zakken, maar de keerpal zit onder een tand, dus de staaf rust erop. De punt van de arm glijdt omlaag over de tanden en valt onder de volgende. Dan is het handvat klaar om weer op te tillen.",
    "De schijf zit dicht bij de as, dus een lange zwaai van het handvat beweegt de arm maar een klein stukje. Dat maakt de duw sterk. Probeer Kort, dan Lang: een korte zwaai tilt een tand, een lange zwaai tilt er twee."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening, die de standaard doormidden toont. Het handvat, de achterplaat die de assen draagt, het aantal tanden en alle maten zijn verzonnen. De zwaartekracht, of een kleine veer, houdt de punten van beide palen tegen de tanden. Als de staaf bijna bovenaan is, worden beide palen vrijgetild en wordt de staaf neergelaten, zodat het optillen opnieuw kan beginnen.",
  values: {},
  text: "Krik bediend door een excentriek, pal en palrad. De bovenste pal is een stop."
});
