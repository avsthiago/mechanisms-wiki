M507.tr(500, {
  title: "Magdeburgse manometer",
  lede: "De druk duwt een dunne metalen schijf een heel klein stukje omhoog. Een hefboom en twee tandwielen maken van die kleine duw een grote zwaai van de wijzer.",
  alt: "Manometer, van voren gezien. Een gegolfde schijf onderaan duwt een stang omhoog tegen een sector met tanden, die een rondsel met de wijzer over een wijzerplaat laat draaien.",
  parts: {
    A: { name: "Schijf", note: "Een dunne, golvende metalen schijf die rondom zijn rand vastzit. De vloeistof of het gas duwt er van onderen tegen." },
    rod: { name: "Duwstang", note: "Geeft de duw van de schijf door aan de sector met tanden." },
    e: { name: "Sector met tanden", note: "Een plak van een groot tandwiel. Hij zwaait om een pen dicht bij de onderkant." },
    out: { name: "Rondsel en wijzer", note: "Een klein tandwiel waaraan de wijzer vastzit. De sector laat het draaien." },
    dial: { name: "Wijzerplaat", note: "De schaal waarover de wijzer beweegt, van 0 tot 10." }
  },
  controls: { pressure: { label: "Druk", unit: " van 10", presets: { "0": "Leeg", "5": "Half", "10": "Vol" } } },
  readouts: { p: "Druk", s: "Sector draait", o: "Wijzer draait" },
  how: [
    "De vloeistof of het gas dat je wilt meten wordt onder de schijf gelaten. De schijf wordt rondom zijn rand vastgehouden, dus alleen het midden kan bewegen. Meer druk laat hem meer bollen. De golven in het metaal maken hem veerkrachtig, dus hij gaat terug als de druk daalt.",
    "Die bolling is veel te klein om te zien. Dus een stang geeft hem door aan een hefboom met tanden aan zijn uiteinde, een sector genoemd. De tanden zitten veel verder van de pen dan de stang, dus ze bewegen veel verder.",
    "Dan maken de tandwielen de beweging nog groter. De sector is een plak van een groot tandwiel, en hij laat een klein tandwiel op de spil van de wijzer draaien. Het kleine tandwiel heeft veel minder tanden, dus de wijzer draait veel verder dan de sector zwaait. Een kleine zwaai brengt de wijzer het grootste deel van de wijzerplaat rond."
  ],
  note: "Dit model is nagebouwd naar Brown's beschrijving. De schijf beweegt hier veel meer dan in een echte manometer, zodat je het kunt zien. De behuizing, de afmetingen, het aantal tanden en de schaal van 0 tot 10 zijn verzonnen.",
  values: {}
});
