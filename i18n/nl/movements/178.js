M507.tr(178, {
  title: "Wisselende snelheid voor een steekbeitel",
  lede: "Een kruk draait met een gelijkmatige snelheid, maar zijn schuivende blok wordt vastgehouden door een ronde gleuf die aan een kant van de as ligt. Als de kruk draait, wordt hij langer en korter. De gereedschapsgeleider beweegt langzaam terwijl hij snijdt en snel op de terugweg, zodat er weinig tijd verloren gaat.",
  alt: "Een grote ronde plaat met een cirkelvormige groef. Een lange krukarm met gleuf staat rechtop op een as bij de onderkant van de groef. Een rood blok schuift in de gleuf van de kruk en in de groef. Een drijfstang loopt van het uiteinde van de kruk naar een gereedschapsgeleider uiterst links, die tussen twee rails rijdt.",
  parts: {
    crank: { name: "Kruk met gleuf", note: "Een lange staaf met een gleuf erin. Hij zit vast aan de as en draait met een gelijkmatige snelheid. Het is het enige onderdeel dat wordt aangedreven." },
    block: { name: "Schuivend blok", note: "Het rode blok zit tegelijk in de gleuf van de kruk en in de ronde groef. Kijk hoe ver het van de as is terwijl het rondgaat." },
    slot: { name: "Cirkelvormige gleuf", note: "Een ronde groef in de vaste plaat. Het middelpunt ligt aan een kant van de as, dus het blok zit aan de ene kant dicht bij de as en aan de andere kant ver ervan." },
    rod: { name: "Drijfstang", note: "Een lange staaf. Het ene uiteinde zit met een pen aan het uiteinde van de schuivende staaf op de kruk. Het andere uiteinde trekt de gereedschapsgeleider." },
    slide: { name: "Gereedschapsgeleider", note: "Een wagen die in een rechte lijn tussen twee rails beweegt. Hij draagt het snijgereedschap." }
  },
  controls: { e: { label: "Verschuiving van de gleuf", presets: { 0: "Geen", 21: "Klein", 42: "Groot" } } },
  readouts: { x: "Geleider", s: "Slag" },
  how: [
    "De kruk draait met een gelijkmatige snelheid rond. Een rood blok rijdt in de gleuf van de kruk. Het blok wordt ook vastgehouden in een ronde groef in de vaste plaat. De groef ligt niet gecentreerd om de as.",
    "Vlak bij de onderkant van de groef is het blok dicht bij de as, dus de kruk is daar kort en de stang beweegt langzaam. Dit is de snijslag. Aan de verre kant is het blok ver van de as, dus de kruk is lang en de stang beweegt snel. Dit is de terugslag. De kruk zelf verandert nooit van snelheid.",
    "Zet de verschuiving op geen en het blok blijft op dezelfde afstand van de as. Probeer dan klein en groot. Kijk naar de waarde van de slag en hoe de gereedschapsgeleider sneller en langzamer gaat."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown laat de kruk met gleuf, de ronde groef en het begin van een stang zien. De achterplaat, de rails, de gereedschapsgeleider, de snijbeitel, de lengte van de stang en de basis zijn verzonnen. De schuivende staaf die de stangpen draagt is getekend langs de gleuf van de kruk. De regeling voor de verschuiving is toegevoegd om te vergelijken.",
  values: { "Cutting": "Snijden", "Returning": "Terugkeren" },
  text: "Inrichting om de snelheid te variëren van de geleider die het snijgereedschap draagt in steek- en vormmachines enzovoort. De aandrijfas loopt door een opening in een vaste schijf, waarin een cirkelvormige gleuf zit. Aan het uiteinde van de genoemde as zit een kruk met gleuf. Een geleider past in de gleuf van de kruk en in de cirkelvormige gleuf; en aan het buitenste uiteinde van deze geleider is de drijfstang bevestigd die de geleider met het snijgereedschap bedient. Wanneer de aandrijfas draait, wordt de kruk rondgevoerd, en de geleider die het uiteinde van de drijfstang draagt wordt geleid door de cirkelvormige gleuf, die excentrisch ten opzichte van de as is geplaatst; daarom wordt, naarmate de geleider de onderkant nadert, de lengte van de kruk verkort en de snelheid van de drijfstang verminderd."
});
