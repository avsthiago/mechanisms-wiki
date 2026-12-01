M507.tr(219, {
  title: "Excentrisch kroonwiel en rondsel",
  lede: "Een lang tandwiel, een rondsel, draait een kroonwiel, een wiel met tanden die rechtop langs de rand staan. Het wiel zit niet in het midden vast aan zijn as. Dus ontmoet het rondsel de rand soms dicht bij de as en soms ver weg, en het wiel versnelt en vertraagt bij elke omwenteling.",
  alt: "Een platte ring met tanden die rechtop langs de rand staan, gehouden door drie armen aan een rechtopstaande as die ver buiten het midden van de ring zit. Een lang gegroefd rondsel op een horizontale as ligt over de rand. De buitenste as loopt in twee lagers op palen. Eén tand van de ring is rood.",
  parts: {
    drive: { name: "Lang rondsel", note: "Een klein tandwiel met zeer lange tanden. Het draait met een vaste snelheid. De rand van het wiel kan het overal over zijn lengte ontmoeten. De rode streep op het uiteinde laat zien dat het draait." },
    driven: { name: "Kroonwiel", note: "Een ring met tanden die rechtop van de bovenkant staan. Kijk naar de rode tand: hij beweegt snel dicht bij de as en langzaam ver ervandaan." },
    arms: { name: "Armen en as", note: "Drie armen houden de ring op de rechtopstaande as. De as zit niet in het midden van de ring, dus zwaait de ring eromheen." }
  },
  controls: { off: { label: "Midden van het wiel", options: { far: "Ver van de as", near: "Een beetje ernaast", on: "Op de as" } } },
  speed: { label: "Snelheid rondsel" },
  readouts: { out: "Kroonwiel", reach: "Vanaf as" },
  how: [
    "Het rondsel draait met een vaste snelheid. Elke tand duwt één tand van de ring langs zich heen. De ring zit ver buiten het midden op zijn as, dus de hele ring zwaait rond de as.",
    "Kijk waar de rand het rondsel kruist. Soms is dat dicht bij de as en soms ver weg. Dichtbij werkt de duw van het rondsel op een korte arm, dus draait het wiel snel. Ver weg moet dezelfde duw de rand over een veel grotere cirkel meenemen, dus draait het wiel langzaam. Het rondsel is lang, zodat zijn tanden de rand overal bereiken.",
    "Kijk naar de aanduidingen Vanaf as en Kroonwiel samen. Kies dan Op de as. Nu kruist de rand het rondsel altijd op dezelfde plek, en blijft de snelheid de hele omwenteling gelijk."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown's rondsel is lang en gegroefd, dus hier is het een rondsel met tanden over de hele lengte, en de rand glijdt erlangs terwijl het wiel zwaait. De tanden grijpen onder een lichte schuine hoek in de tanden van de ring als de rand ver van het midden van het rondsel is. Een echt wiel zou daarvoor tanden met een aangepaste vorm nodig hebben. De lagers, de palen, de voet, het voetlager onder de as, de vorm van de armen, de maten en het aantal tanden zijn verzonnen. De andere twee standen van het wiel zijn toegevoegd om te vergelijken.",
  text: "Veranderlijke draaiende beweging door kroonwiel en rondsel. Het kroonwiel is excentrisch ten opzichte van de as geplaatst, daarom verandert de relatieve straal."
});
