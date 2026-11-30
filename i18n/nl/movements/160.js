M507.tr(160, {
  title: "Trapper, veer en riem",
  lede: "Een voettrapper trekt aan een riem, en de riem ligt een keer om een wiel. Elke duw laat het wiel de ene kant op draaien. Een gebogen veer tilt de trapper weer omhoog, en het wiel draait terug de andere kant op.",
  alt: "Een platte trapper helt omhoog naar rechts vanaf een klein steunpunt op de grond. Een dunne riem stijgt ervan op, recht omhoog langs een rond wiel dat van opzij te zien is, en is vastgebonden aan het rechteruiteinde van een lange gebogen veer erboven. De riem ligt een keer om het wiel.",
  parts: {
    treadle: { name: "Trapper", note: "Een platte plank die draait om een pen aan zijn linkeruiteinde. De voet duwt het rechteruiteinde omlaag." },
    band: { name: "Riem", note: "Een dunne riem, vastgebonden aan de trapper en aan de veer, en een keer om het wiel gewikkeld. Kijk hoe de rode kraal met de riem meereist." },
    wheel: { name: "Katrol", note: "Een wiel waar de riem omheen ligt. De riem kan niet slippen, dus het wiel draait eerst de ene kant op en dan de andere. Kijk naar de rode streep." },
    spring: { name: "Veer", note: "Een lange gebogen strook veerkrachtig metaal, aan het verre uiteinde stevig vastgehouden. De riem buigt hem omlaag. Als de voet loskomt, veert hij terug en tilt de trapper op." }
  },
  controls: { wheel: { label: "Katrol", options: { wide: "Breed", narrow: "Smal" } } },
  speed: { label: "Trappen", unit: " per min" },
  readouts: { drop: "Trapper", rpm: "Katrol" },
  how: [
    "Druk de trapper omlaag. Hij trekt de riem mee omlaag, en de riem kan niet slippen op het wiel, dus hij sleept het wiel rond. De riem buigt ook de veer omlaag.",
    "Laat los en de veer veert terug. Hij trekt de riem omhoog en tilt de trapper klaar voor de volgende duw. Nu draait het wiel de andere kant op. De rode kraal op de riem laat zien dat de riem dezelfde afstand beweegt als de trapper.",
    "Een wiel dat zo heen en weer wordt gedraaid kan een draaibank of een slijpsteen aandrijven. Probeer het brede wiel, dan het smalle en vergelijk hoe ver het wiel bij elke duw draait."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De basis, de pensteunen, de paal achter het wiel en de muur die de veer vasthoudt zijn verzonnen. De riem loopt recht omhoog en is op een vaste plek aan de veer vastgebonden, en de trapper beweegt vanzelf in plaats van door een voet. De veer buigt als een veerkrachtige strook die aan een kant vastzit. Alle afmetingen zijn verzonnen. Het smalle wiel is toegevoegd om het effect van de grootte te laten zien.",
  values: { " rpm": " tpm" },
  text: "Afwisselend kromlijnige beweging wordt afwisselend cirkelvormige beweging. Wanneer de trapper is ingedrukt, tilt de veer bovenaan hem op voor de volgende slag; de verbindingsband loopt een keer om de katrol, waaraan hij beweging geeft."
});
