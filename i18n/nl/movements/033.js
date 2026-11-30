M507.tr(33, {
  title: "Ovale tandwielen",
  lede: "Twee ovale tandwielen draaien elkaar rond. Het eerste draait gelijkmatig, maar het tweede gaat bij elke omwenteling twee keer sneller en twee keer langzamer. Machines gebruikten dit als een onderdeel het ene moment snel en het volgende moment langzaam moest bewegen.",
  alt: "Twee ovale getande wielen naast elkaar op een rechtopstaande plaat, met in elkaar grijpende tanden. Het linker staat rechtop en het rechter ligt plat. Het linker wiel drijft aan, en een rode streep markeert het rechter wiel.",
  parts: {
    drive: { name: "Aandrijvend tandwiel", note: "Een ovaal tandwiel dat met een vaste snelheid draait. In een echte machine zou een motor of een waterrad het draaien." },
    driven: { name: "Aangedreven tandwiel", note: "Een ovaal tandwiel met dezelfde vorm. Kijk naar de rode streep. Die haast zich en blijft dan achter, twee keer per omwenteling." }
  },
  controls: { shape: { label: "Vorm van de wielen", options: { round: "Bijna rond", oval: "Ovaal", long: "Lang ovaal" } } },
  readouts: { in: "Aandrijving", out: "Aangedreven" },
  how: [
    "Het blauwe wiel draait gelijkmatig. Kijk nu naar de rode streep op het oranje wiel. Die haast zich en blijft dan achter, twee keer per omwenteling. Toch maken beide wielen elke hele omwenteling samen af. Een minteken in de aanduiding betekent de andere kant op.",
    "De reden is de plek waar de tanden elkaar raken. Als een lang uiteinde van het blauwe wiel een platte zijde van het oranje wiel ontmoet, zitten de blauwe tanden ver van hun as en de oranje tanden dicht bij de hunne. Een lange hefboom drijft dan een korte aan, dus draait het oranje wiel sneller. Een kwart slag later is het andersom en draait het oranje wiel langzamer.",
    "De twee assen bewegen nooit. Waar het ene wiel uitsteekt, moet het andere dus evenveel naar binnen zitten. Probeer Bijna rond, dan Lang ovaal. Hoe langer het ovaal, hoe meer de snelheid stijgt en daalt."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown tekent echte ellipsen, elk op een as door het midden. Twee echte ellipsen die zo vastzitten kunnen niet in elkaar blijven grijpen, dus de ovalen hier hebben een iets andere vorm die netjes over elkaar rolt. De plaat die de assen vasthoudt, de maten en het aantal tanden zijn verzonnen. De keuze van de vorm is toegevoegd om te laten zien wat die verandert.",
  values: {},
  text: "Elliptische rechte tandwielen. Deze worden gebruikt waar een draaiende beweging met wisselende snelheid nodig is, en de wisseling van snelheid wordt bepaald door de verhouding tussen de lengtes van de lange en korte as van de ellipsen."
});
