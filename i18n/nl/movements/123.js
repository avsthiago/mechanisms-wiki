M507.tr(123, {
  title: "Dubbele tandheugel en getande halve wielen",
  lede: "Een frame met aan elke kant een getande staaf schuift op en neer. Twee halve wielen worden om de beurt door de staven geduwd en draaien één middentandwiel. Het middentandwiel draait altijd dezelfde kant op, zodat recht duwen en trekken een gelijkmatige draaiing wordt.",
  alt: "Een hoog frame met aan elke kant een getande staaf staat in het midden. Links en rechts ervan staat een half wiel met tanden op de gebogen rand. Achter elk half wiel zit een klein tandwiel, en beide kleine wielen raken een groter middentandwiel dat je door de opening tussen de staven ziet.",
  parts: {
    frame: { name: "Dubbele tandheugel", note: "Een frame met aan elke kant een getande staaf, een tandheugel. Het schuift op en neer. Kijk naar het rode blokje erop." },
    sector: { name: "Getande sectoren", note: "Twee stukken van een wiel met tanden op hun gebogen rand, sectoren genoemd. Aan elk zit een klein tandwiel vast, erachter. Beide draaien steeds dezelfde kant op." },
    centre: { name: "Middentandwiel", note: "De uitgang. Het zit achter het frame en wordt gedraaid door de twee kleine tandwielen. De rode streep laat zien dat het altijd dezelfde kant op draait." }
  },
  readouts: { y: "Frame", who: "Duwt", out: "Middentandwiel" },
  speed: { label: "Op en neer", unit: " per min" },
  viewLabels: { "3d": "3D", front: "Voor", side: "Zij" },
  how: [
    "Het frame schuift op en neer. Zijn twee getande staven staan tegenover twee halve wielen, een aan elke kant. Een half wiel heeft tanden op maar een deel van zijn gebogen rand, dus het grijpt een staaf tijdens een deel van elke omwenteling en laat dan los.",
    "Als het frame omhoog gaat, wordt het linker halve wiel rondgeduwd. Zijn tanden zijn op en het frame stopt even. Dan raakt de eerste tand van het rechter halve wiel de andere staaf en gaat het frame naar beneden. Nu wordt het rechter halve wiel op dezelfde manier rondgeduwd. Een klein tandwiel achter elk half wiel draait het middentandwiel, dus het middentandwiel stopt nooit en draait nooit terug.",
    "Zet de snelheid heel laag. Volg het rode blokje terwijl het frame op en neer gaat en kijk naar de rode streep op het middentandwiel. Het frame verandert elke keer van richting, maar de streep nooit."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De twee aanslagen op de tandheugel en het gebogen stuk op het middentandwiel zijn weggelaten. Hier houdt het middentandwiel de twee halve wielen in de maat, en de tanden zijn door berekening op één lijn gezet, zodat elk half wiel zijn staaf pakt nadat het andere heeft losgelaten. De standaard, de geleideblokken, de eindstaven, de maten en het aantal tanden zijn verzonnen. Het frame stopt en keert aan elk eind in een oogwenk om, wat een echte machine alleen kan met een zwaar wiel dat hem erdoorheen helpt. De uiteinden van elk half wiel hebben geen tanden, zodat ze nooit tegen de staven botsen.",
  values: { "Left": "Links", "Right": "Rechts" },
  text: "Bedoeld als vervanging van de kruk. De heen en weer gaande rechtlijnige beweging van de dubbele tandheugel geeft een doorlopende draaiende beweging aan het middentandwiel. De tanden op de tandheugel werken op die van de twee halfronde getande sectoren, en de rechte tandwielen die aan de sectoren vastzitten, werken op het middentandwiel. De twee aanslagen op de tandheugel, met stippellijnen getekend, worden gevangen door het gebogen stuk op het middentandwiel en laten de getande sectoren om de beurt in de dubbele tandheugel grijpen."
});
