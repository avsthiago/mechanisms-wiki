M507.tr(38, {
  title: "Deels gelijkmatige, deels wisselende draaiing",
  lede: "Twee even grote tandwielen draaien elkaar het grootste deel van een omwenteling met dezelfde snelheid rond. Dan houden hun tanden op en nemen twee paar getande armen het over. Het ene paar laat het tweede wiel haasten en het andere laat het treuzelen, terwijl het eerste wiel gelijkmatig blijft draaien.",
  alt: "Twee even grote tandwielen naast elkaar op een rechtopstaande plaat, elk met een brede schijf eruit gesneden. In elke uitsnijding zit een korte getande arm bij het midden en een lange getande arm die tot het andere wiel reikt. Het linker wiel drijft aan, en een rode streep markeert het rechter wiel.",
  parts: {
    drive: { name: "Aandrijvend tandwiel", note: "Een tandwiel met een stuk eruit, gedraaid met een vaste snelheid. Zolang zijn tanden in de tanden van het andere wiel grijpen, draaien beide even snel." },
    driven: { name: "Aangedreven tandwiel", note: "Hetzelfde tandwiel, een halve slag gedraaid. Kijk naar de rode streep. Die draait gelijkmatig, haast zich en treuzelt dan." },
    fast: { name: "Snel paar", note: "Een lange getande arm op het aandrijvende wiel duwt een korte op het aangedreven wiel. Een kleine zwaai van de lange arm draait de korte ver rond." },
    slow: { name: "Langzaam paar", note: "Een korte getande arm op het aandrijvende wiel duwt een lange op het aangedreven wiel. De korte arm moet ver draaien om de lange een beetje te laten zwaaien." }
  },
  controls: { arms: { label: "Getande armen", options: { drawn: "Zoals getekend", close: "Dichter in grootte" } } },
  readouts: { in: "Aandrijving", out: "Aangedreven", mesh: "In aangrijping" },
  how: [
    "Het linker tandwiel draait gelijkmatig. Het grootste deel van de omwenteling duwen zijn tanden de tanden van het rechter wiel. De wielen zijn even groot, dus het rechter draait even snel, de andere kant op. Een minteken in de aanduiding betekent de andere kant op.",
    "Elk wiel heeft een stuk eruit gesneden, dus een tijd lang raken de grote tanden elkaar niet. Getande armen vullen de uitsnijding. Eerst duwt een lange arm links een korte arm rechts. De punt van een lange arm legt een grote afstand af, dus de korte arm wordt rondgeslingerd en het rechter wiel haast zich. Later duwt een korte arm links een lange arm rechts, en treuzelt het rechter wiel.",
    "Het haasten en het treuzelen heffen elkaar op, dus beide wielen maken elke omwenteling nog steeds samen af. Probeer Zoals getekend, dan Dichter in grootte en kijk hoeveel de aangedreven snelheid verandert."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown toont alleen de twee ingesneden wielen en de getande armen tussen hun middelpunten. De plaat, de maten en het aantal tanden zijn verzonnen. Aan het einde van sommige rijen is een tand of twee weggelaten, zodat tanden elkaar niet raken als de snelheid verandert. In een echte machine zouden deze snelheidswisselingen als scherpe klappen komen. De keuze van de armgroottes is toegevoegd om te laten zien wat die verandert.",
  values: { "Fast pair": "Snel paar", "Gear teeth": "Tandwielen", "Slow pair": "Langzaam paar" },
  text: "Een manier om draaibeweging om te zetten, waarbij de snelheid tijdens een deel van de omwenteling gelijkmatig is en tijdens een ander deel wisselt."
});
