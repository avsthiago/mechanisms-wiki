M507.tr(137, {
  title: "Expansie-excentriek",
  lede: "Een knobbelige nok draait op een as tussen twee kleine rollen. De rollen zitten op een gevorkte arm, dus de arm wordt opgetild en laat zakken terwijl de nok rondgaat. Een stang aan de arm bedient de schuifklep van een stoommachine.",
  alt: "Een knobbelige schijf op een as zit tussen twee kleine wieltjes aan de uiteinden van een C-vormige arm. Een lange arm loopt van de C naar rechts en eindigt in een ring, met een stang eraan omlaag. Een tweede stang hangt van het onderste wieltje omlaag.",
  parts: {
    cam: { name: "Nok op de as", note: "Een knobbelige schijf vastgemaakt aan de as. Ze is in sommige richtingen breder dan in andere. De rode pen markeert één kant. Kijk hoe hij rondgaat." },
    arm: { name: "Gevorkte arm", note: "Een C-vormige arm met een lange arm naar rechts. Hij kan alleen op en neer bewegen, omdat de stangen eronder in geleiders schuiven." },
    rollers: { name: "Rollen", note: "Twee kleine wieltjes aan de uiteinden van de C. Een rolt over de bovenkant van de nok en een onder de nok. Ze laten hem nooit los." },
    rod: { name: "Klepstang", note: "Hangt aan de ring aan het eind van de lange arm. In een machine zou hij de schuifklep op en neer bewegen." }
  },
  controls: { a: { label: "Vorm van de nok", options: { "1.5": "Zacht", "2.67": "Platte top", "5.5": "Knobbelig" } } },
  readouts: { y: "Hoogte van de arm", v: "Snelheid van de arm" },
  how: [
    "De as draait de nok. De nok is niet rond, dus hij duwt tegen de twee rollen terwijl hij langskomt. Kijk naar de rode pen.",
    "Een rol zit boven de nok en een eronder. De ruimte ertussen is precies zo breed als de nok, dus beide rollen raken hem de hele omwenteling. Als het brede deel omhoog zwaait, tilt het de arm op. Als het omlaag zwaait, zakt de arm. De stangen eronder schuiven in geleiders, dus de arm gaat recht op en neer en nooit zijwaarts.",
    "De knobbels laten de arm onderweg versnellen en vertragen. Probeer Zacht, Platte top en Knobbelig en kijk naar de snelheid van de arm."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De geleiders, de standaard achter de as, de tweede stang onder de onderste rol, de voet en de maten zijn verzonnen. Brown's klepstang loopt buiten de rand van de tekening. De nok heeft zo'n vorm dat zijn breedte nooit verandert, zodat beide rollen hem blijven raken. De drie nokvormen zijn toegevoegd om te vergelijken.",
  text: "Expansie-excentriek, in Frankrijk gebruikt om de schuifklep van een stoommachine te bedienen. De excentriek zit vast op de krukas en geeft beweging aan de gevorkte trillende arm, aan wiens onderkant de klepstang is bevestigd."
});
