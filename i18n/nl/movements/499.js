M507.tr(499, {
  title: "Bourdonmanometer",
  lede: "Een gebogen metalen buis probeert recht te worden als de druk erin stijgt. Zijn twee vrije uiteinden gaan een beetje uit elkaar. Schakels, een hefboom met tanden en een klein tandwiel maken van die kleine beweging een grote zwaai van de wijzer.",
  alt: "Een ronde manometer, van voren gezien. Een platte metalen buis, bijna tot een ring gebogen, wordt bovenaan vastgehouden. Zijn twee vrije uiteinden onderaan trekken aan twee schakels die met een hefboom met tanden zijn verbonden, die een klein tandwiel met een lange wijzer over een gebogen schaal laat draaien.",
  parts: {
    tube: { name: "Gebogen buis", note: "Een platte buis, aan beide uiteinden gesloten en bovenaan vastgehouden. De druk erin maakt hem recht, dus zijn uiteinden gaan uit elkaar." },
    sector: { name: "Schakels en hefboom met tanden", note: "Elk uiteinde van de buis trekt aan een schakel. De schakels laten een hefboom met tanden bovenop draaien, een sector genoemd." },
    pinion: { name: "Klein tandwiel en wijzer", note: "De sector laat dit kleine tandwiel, een rondsel genoemd, draaien, en de wijzer zit vast aan zijn spil. Kijk naar de rode wijzer." },
    dial: { name: "Schaal", note: "Gemarkeerd van 0 tot 10 bar. Eén bar is ongeveer de druk van de lucht om ons heen." },
    case: { name: "Behuizing", note: "Houdt alles vast. De druk komt binnen door de steel onderaan en een dunne pijp erachter voert hem naar de buis." }
  },
  controls: { p: { label: "Druk", unit: " bar", presets: { "0": "Geen", "5": "Half", "10": "Vol" } } },
  readouts: { p: "Druk", a: "Wijzer" },
  how: [
    "De buis is plat, niet rond, en bijna tot een ring gebogen. Hij wordt bovenaan stevig vastgehouden, en beide uiteinden zijn vrij. Als stoom of water wordt binnengelaten, probeert de druk de platte buis rond te maken. Een platte buis die ronder wordt, wordt ook rechter, dus de ring opent en zijn uiteinden gaan uit elkaar.",
    "De uiteinden bewegen maar een klein stukje. Elk trekt aan een schakel. De ene schakel trekt aan de bovenkant van de hefboom met tanden en de andere aan de onderkant, dus ze laten hem allebei dezelfde kant op draaien. De tanden zitten ver van de pen van de hefboom, en ze laten een veel kleiner tandwiel draaien. Dus de wijzer zwaait veel verder dan de uiteinden van de buis bewegen.",
    "Als de druk daalt, krult het veerkrachtige metaal terug en keert de wijzer terug. Zet de druk van Geen naar Vol en kijk naar de ruimte tussen de uiteinden van de buis."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De uiteinden van een echte buis bewegen ongeveer een millimeter; hier bewegen ze veel meer, zodat je het kunt zien. De pijp achter de buis, de afmetingen, het aantal tanden en de schaal van 0 tot 10 bar zijn verzonnen.",
  values: {},
  keep: ["bar"],
  text: "Aneroïde manometer, bekend als de \"Bourdonmanometer\", naar de naam van zijn uitvinder, een Fransman. B is een gebogen buis die aan zijn uiteinden gesloten is, bij C, het midden van zijn lengte, is vastgezet, en vrije uiteinden heeft. De druk van stoom of een andere vloeistof die in de buis wordt gelaten, probeert hem min of meer recht te maken, naar gelang van zijn sterkte. De uiteinden van de buis zijn verbonden met een sector met tanden, die in een rondsel op de spil van een wijzer grijpt die de druk op een wijzerplaat aangeeft."
});
