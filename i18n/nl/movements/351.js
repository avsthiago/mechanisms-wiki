M507.tr(351, {
  title: "Stampers met een rondsel met gedeeltelijke tanden",
  lede: "Een klein tandwiel, een rondsel genoemd, met tanden op maar een deel van zijn rand tilt een staande stang met een rij tanden. Als de laatste tand loslaat, valt de stang door zijn eigen gewicht en raakt de voet. Dan komt het wiel rond en tilt hem weer op.",
  alt: "Een staande stang met een rij tandwieltanden aan de rechterkant, vastgehouden door twee geleiders, met een zware zeskantige kop aan zijn voet boven een voet. Rechts zit een tandwiel met tanden op maar een deel van zijn rand, dat in de tanden van de stang grijpt.",
  parts: {
    gear: { name: "Aandrijvend tandwiel", note: "Een rondsel met tanden op maar een deel van zijn rand. Het draait de hele tijd. Kijk naar de rode streep om zijn omwentelingen te tellen." },
    rod: { name: "Stampstang", note: "De staande stang met een rij tanden, een tandheugel genoemd. Hij glijdt omhoog en omlaag in twee geleiders. Kijk hoe hij langzaam stijgt en snel valt." },
    head: { name: "Stampkop", note: "De zware voet van de stang. Hij doet het stampen als de stang valt." },
    anvil: { name: "Voetblok", note: "Het blok waarop de kop valt. Het beweegt niet." }
  },
  controls: { k: { label: "Tanden op het tandwiel", options: { 3: "3 tanden", 5: "5 tanden", 7: "7 tanden" } } },
  readouts: { h: "Stang omhoog", n: "Slagen" },
  how: [
    "Het tandwiel draait gelijkmatig. Terwijl zijn tanden langs de stang gaan, haken ze in de tanden van de stang en duwen de stang omhoog. De stang stijgt even snel als de rand van het tandwiel.",
    "Dan laat de laatste tand los. Het gladde deel van de rand kan de stang niet vasthouden, dus niets houdt hem omhoog. Hij valt door zijn eigen gewicht en de kop raakt de voet. Daar blijft hij rusten tot de eerste tand weer rondkomt en in dezelfde opening valt.",
    "Hoe meer tanden het tandwiel heeft, hoe hoger de stang gaat en hoe harder de slag. Probeer 3 tanden, dan 7, en kijk hoe ver de stang valt."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De twee geleiders, de achterplaat, de voet en de afmetingen zijn verzonnen. De kop is zeskantig getoond zoals in de tekening. De stang valt alleen door zijn eigen gewicht, zoals in het boek, zonder veer. De keuze van 3 of 5 tanden is toegevoegd ter vergelijking.",
  text: "Stamper. Verticale slagen die worden afgeleid van een horizontale draaiende as. Het verminkte tandrondsel werkt op de tandheugel om de stang op te tillen tot zijn tanden de tandheugel verlaten en de stang laten vallen."
});
