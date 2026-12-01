M507.tr(55, {
  title: "Twee snelheden uit één rondsel",
  lede: "Eén klein tandwiel draait twee grotere tandwielen die hetzelfde middelpunt delen. Het ene draait de ene kant op, het andere de andere kant op, elk met zijn eigen snelheid. Zo kan één aandrijving twee snelheden tegelijk geven.",
  alt: "Een grote ring met tanden aan de binnenrand. In het midden zit een gewoon tandwiel op dezelfde as. Een klein tandwiel zit ertussen aan de linkerkant, met zijn tanden in beide. Een donkere streep markeert het middelste wiel en een rode streep markeert de ring.",
  parts: {
    drive: { name: "Rondsel", note: "Het kleine aandrijvende tandwiel. Het blijft op één plek en raakt beide andere tandwielen tegelijk." },
    driven: { name: "Binnenwiel", note: "Een gewoon tandwiel in het midden, geduwd door de buitenkant van het rondsel. Kijk naar de donkere streep. Het draait de andere kant op dan het rondsel." },
    ring: { name: "Ring", note: "Een grote ring met tanden aan de binnenkant, geduwd door de andere kant van het rondsel. Kijk naar de rode streep. Hij draait dezelfde kant op als het rondsel, maar langzaam." }
  },
  controls: { size: { label: "Binnenwiel", options: { small: "Klein", mid: "Middel", big: "Groot" } } },
  readouts: { in: "Rondsel", a: "Binnenwiel", c: "Ring" },
  how: [
    "Het kleine tandwiel, een rondsel genoemd, draait gelijkmatig. Zijn tanden reiken aan de ene kant naar het binnenwiel en aan de andere kant naar de ring. Beide gaan draaien, maar de andere kant op. Een minteken in de aanduiding betekent de andere kant op.",
    "Het binnenwiel raakt de buitenkant van het rondsel, dus draait het ertegenin, zoals twee tandwielen naast elkaar. De ring sluit om het rondsel heen, dus wordt hij dezelfde kant op meegenomen. De ring heeft veel meer tanden dan het binnenwiel, dus draait hij veel langzamer.",
    "Probeer Klein, dan Middel, dan Groot. De ring blijft gelijk en draait met bijna dezelfde snelheid. Het binnenwiel vertraagt flink naarmate het groeit. Kijk naar de twee strepen."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown toont alleen de drie tandwielen. De plaat, de paal die het rondsel vasthoudt, de spaken van de ring en zijn holle as, de maten en het aantal tanden zijn verzonnen. De keuze van de grootte van het binnenwiel is toegevoegd om te laten zien hoe die de snelheden bepaalt.",
  values: {},
  text: "Verschillende snelheid gegeven aan twee tandwielen, A en C, op dezelfde as, door het rondsel D."
});
