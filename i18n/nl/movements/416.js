M507.tr(416, {
  title: "Veer voorbij het dode punt",
  lede: "Een voetpedaal, een trapper genoemd, draait een wiel via een kruk en een stang. Twee keer per omwenteling wijst de stang recht naar de as, en een duw daar doet niets. Een veer trekt de kruk weg van die dode punten, zodat de trapper altijd start.",
  alt: "Een zwaar wiel met een kruk op zijn vlak. Een lange stang hangt van de krukpen omlaag naar een trapper die bij de vloer draait. Een koord loopt van de krukpen naar een veertrommel op een paal links.",
  parts: {
    treadle: { name: "Trapper", note: "Het voetpedaal. Het zwaait op een pen bij de vloer. De voet drukt het lange linkeruiteinde omlaag." },
    wheel: { name: "Wiel en kruk", note: "Een zwaar wiel met een kruk op zijn vlak. Kijk hoe de rode krukpen rondgaat." },
    rod: { name: "Drijfstang", note: "Verbindt de krukpen met het korte uiteinde van de trapper. Hij kan alleen in zijn lengterichting duwen of trekken." },
    spring: { name: "Veer en koord", note: "Een spiraalveer windt een trommel op de vaste paal. Een koord van de trommel trekt de krukpen altijd naar de paal toe." }
  },
  controls: { k: { label: "Sterkte van de veer", presets: { "1": "Zwak", "5": "Zoals getekend", "10": "Sterk" } } },
  readouts: { foot: "Voet", rpm: "Wiel", dc: "Van dood punt" },
  values: { "Pushing": "Duwt", "Resting": "Rust" },
  how: [
    "De voet drukt de trapper een paar omwentelingen in en rust dan. Kijk waar de kruk elke keer stopt. De voet kan alleen omlaag duwen, dus hij drijft het wiel een halve omwenteling aan. Het zware wiel draagt het door de andere helft.",
    "Als de krukpen recht boven of onder de as zit, duwt de stang recht op de as af. Die duw kan hem helemaal niet draaien. Dit zijn de dode punten. Zonder hulp laat het gewicht van de trapper de kruk in een ervan tot rust komen, en dan zit de voet vast. Het koord trekt de pen naar links, dus de kruk komt weg van de dode punten tot rust.",
    "Als de kruk opzij rust, laat een duw op de trapper hem meteen starten. Probeer een zwakke veer en kijk hoe hij dicht bij een dood punt stopt, of aan de verkeerde kant, waar de voet hem niet kan starten. Probeer dan de veer zoals getekend."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown toont de veer als een cirkel om een paal met een lijn naar de krukpen. Hier is het een spiraalveer die een trommel windt, en de lijn is een koord. Het frame, de vloer, de gewichten van de delen, de wrijving in de lagers en de duw van de voet zijn verzonnen. De voet is niet getoond. Hij drukt alleen zolang de trapper omlaag kan.",
  text: "Een inrichting om de kruk van een trapperbeweging over de dode punten te helpen. De schroefveer, A, heeft de neiging de kruk, B, te bewegen in een richting loodrecht op de dode punten."
});
