M507.tr(211, {
  title: "Onderbroken rondsel met vergrendelende kromme",
  lede: "Een groot tandwiel draait de hele tijd, maar het kleine tandwiel ernaast, een rondsel, draait maar af en toe. Elke keer dat het grote wiel één keer rondgaat, draait het kleine precies één keer rond en staat dan stil. Terwijl het wacht, zit het vast, zodat het niet kan wegkruipen.",
  alt: "Een groot tandwiel met tanden op maar een deel van de rand, de rest van de rand is glad. Links ernaast een klein tandwiel met een gebogen arm aan de voorkant en een groene plaat erachter, waarvan de rand is uitgehold om om de gladde rand te passen. Een kleine pen staat op het vlak van het grote wiel, vlak voor de tanden.",
  parts: {
    wheel: { name: "Groot tandwiel", note: "Draait gelijkmatig. Het heeft tanden op ongeveer een derde van de rand en een gladde rand op de rest. Let op de rode pen op het vlak." },
    pinion: { name: "Klein tandwiel", note: "Het heeft tanden helemaal rond. Het draait één keer rond elke keer dat de tanden van het grote wiel langskomen, en wacht dan." },
    guide: { name: "Geleidestuk", note: "Een arm aan de voorkant van het kleine tandwiel. De pen op het grote wiel stoot ertegen en zet het kleine wiel in beweging, zodat de eerste tanden netjes in elkaar vallen." },
    lock: { name: "Vergrendelplaat", note: "Een plaat achter het kleine tandwiel. De rand is uitgehold in dezelfde kromming als de gladde rand van het grote wiel, dus houdt hij het kleine wiel stil terwijl die rand er langs glijdt." }
  },
  readouts: { out: "Klein tandwiel", n: "Omwentelingen" },
  how: [
    "Het grote tandwiel draait gelijkmatig. Het grootste deel van de tijd staat het kleine tandwiel stil. Dan raakt de rode pen op het grote wiel de gebogen arm op het kleine wiel. Het kleine wiel begint te bewegen, de tanden grijpen in elkaar en nemen het één keer helemaal mee. Dan staat het weer stil.",
    "Achter het kleine tandwiel zit een groene plaat. De rand is uitgehold in dezelfde kromming als de gladde rand van het grote wiel. Terwijl de gladde rand langskomt, glijdt hij rond in die holte. De plaat kan niet draaien zonder tegen de rand te schuren, dus het kleine wiel zit vast. Waar het grote wiel tanden heeft, is de gladde schijf erachter weggesneden, zodat de groene plaat vrij kan draaien.",
    "Kijk naar de teller Omwentelingen. Elke omwenteling van het grote wiel telt er precies één bij. Zet de snelheid heel laag en kijk hoe de pen het kleine wiel in beweging zet voordat de eerste tand er is."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De plaat en de voet die de assen dragen, de maten, het aantal tanden en de vorm van het geleidestuk zijn verzonnen. Brown's vergrendelstuk en geleidestuk zijn moeilijk te onderscheiden, dus hier zit de vergrendelplaat achter het kleine tandwiel en is de gladde rand van het wiel een schijf achter de tanden. De beweging is zo berekend dat de pen en de tanden het kleine wiel precies één omwenteling laten maken en niets schuurt. Zoals bij een echte machine begint en stopt het kleine wiel met een kleine klap.",
  values: { " turns": " omwentelingen", " turn": " omwenteling" },
  text: "Een continue draaiende beweging van het grote wiel geeft een onderbroken draaiende beweging aan de as van het rondsel. Het deel van het rondsel dat naast het wiel te zien is, is volgens dezelfde kromme gesneden als het gladde deel van de omtrek van het wiel, en dient daarom als vergrendeling terwijl het wiel een deel van een omwenteling maakt, totdat de pen op het wiel tegen het geleidestuk op het rondsel stoot, waarna de as van het rondsel een nieuwe omwenteling begint."
});
