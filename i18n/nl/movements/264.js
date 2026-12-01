M507.tr(264, {
  title: "Twee wormwielen op één worm",
  lede: "Eén worm draait twee even grote wielen naast elkaar. Het ene wiel heeft één tand meer dan het andere, dus draait het een klein beetje langzamer. De twee lopen langzaam uit elkaar, een manier om een heel groot aantal omwentelingen te tellen.",
  alt: "Twee grote getande wielen staan naast elkaar op één horizontale as, van de zijkant gezien. Een dikke worm ligt over de bovenkant van beide. Twee dunne wijzers steken naast de wielen uit de as omhoog, een bij elk wiel.",
  parts: {
    worm: { name: "Worm", note: "Een dikke schroef die over de bovenkant van beide wielen ligt. Een tandwiel dat door zo'n schroef wordt gedraaid heet een wormwiel. Elke omwenteling zet elk wiel één tand verder." },
    w1: { name: "Vast wormwiel", note: "Vast aan de as. Zijn wijzer zit op het verre uiteinde van de as." },
    w2: { name: "Los wormwiel", note: "Draait vrij op de as. Het heeft één tand meer, dus is een beetje langzamer. Zijn wijzer zit op een buis die uit het wiel komt." }
  },
  controls: { n2: { label: "Los wormwiel", options: { "20": "Even veel tanden", "21": "Eén tand meer" } } },
  speed: { label: "Snelheid van de worm" },
  readouts: { t: "Worm", g: "Verschil" },
  how: [
    "Draai de worm en beide wielen kruipen dezelfde kant op rond. Elke omwenteling van de worm zet elk wiel één tand verder. In het begin staan de twee wijzers bij elkaar.",
    "Eén tand is een kleinere stap op het wiel met meer tanden, omdat zijn tanden dichter op elkaar zitten. Dus dat wiel loopt bij elke omwenteling een beetje achter. Het verschil tussen de wijzers groeit elke keer met hetzelfde kleine beetje. Er zijn evenveel omwentelingen van de worm nodig als beide aantallen tanden met elkaar vermenigvuldigd, voordat een wiel een hele omwenteling wint.",
    "Probeer Even veel tanden en de wijzers gaan nooit uit elkaar. Probeer dan Eén tand meer en kijk hoe het verschil groeit. Kijk van opzij om de wijzers te zien."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown gebruikt wielen van 100 en 101 tanden; dit model gebruikt er veel minder, zodat je het uit elkaar lopen in minuten kunt zien. De standaarden, de voet en de maten zijn verzonnen. Zoals Brown zegt, zijn de wielen even groot, dus de tanden van het losse wiel zitten een beetje dichter bij elkaar dan de schroefdraad van de worm. Een echt paar zou de tanden daarop afstemmen.",
  values: { " turns": " omwentelingen", " turn": " omwenteling" },
  text: "Twee wormwielen met gelijke diameter, maar het ene heeft één tand meer dan het andere, beide in ingrijping met dezelfde worm. Stel dat het eerste wiel 100 tanden heeft en het tweede 101, dan wint het ene wiel één omwenteling op het andere tijdens het passeren van 100 x 101 tanden van een van beide wielen door het middelpuntsvlak, of tijdens 10.100 omwentelingen van de worm."
});
