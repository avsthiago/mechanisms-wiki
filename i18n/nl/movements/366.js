M507.tr(366, {
  title: "Boormachine",
  lede: "Een kruk draait een groot kegeltandwiel, dat een klein tandwiel draait, een rondsel, op een staande boorstang, zodat de boor snel draait. De boorstang kan door het kleine tandwiel schuiven, en een voetpedaal duwt hem tijdens het draaien omlaag in het werkstuk.",
  alt: "Een frame draagt een groot kegeltandwiel op een zijwaartse as met een kruk, dat ingrijpt in een klein kegeltandwiel op een staande boorstang. De boor hangt onder het frame. Een lange pedaalhefboom onderaan is met een stang en een hoekhefboom verbonden met de top van de boorstang.",
  parts: {
    big: { name: "Kruk en aandrijftandwiel", note: "Jij draait aan de kruk. Het aandrijftandwiel op dezelfde as heeft twee keer zoveel tanden als het kleine." },
    small: { name: "Rondsel", note: "Draait twee keer per omwenteling van het aandrijftandwiel. Het draait de boorstang, maar laat hem op en neer schuiven." },
    drill: { name: "Boorstang", note: "Draait mee met het kleine tandwiel en schuift erdoor omlaag. Een groef langs de stang houdt een spie in het tandwiel vast. Kijk hoe hij omlaag gaat." },
    levers: { name: "Pedaal en hefbomen", note: "Als je het uiteinde van het pedaal indrukt, gaat de stang omhoog en de hoekhefboom bovenaan duwt de boor omlaag." }
  },
  controls: { p: { label: "Pedaal ingedrukt", presets: { "0": "Omhoog", "50": "Half", "100": "Omlaag" } } },
  speed: { label: "Snelheid van de kruk" },
  readouts: { c: "Kruk", d: "Boor", p: "Boor omlaag" },
  how: [
    "Draai aan de kruk. Het aandrijftandwiel draait mee, en zijn tanden duwen tegen de tanden van het kleine tandwiel. Het kleine tandwiel heeft de helft van de tanden, dus het draait twee keer zo snel. Het zit op de staande boorstang, dus de boor draait twee keer zo snel als de kruk.",
    "De boorstang loopt door het kleine tandwiel. Een groef langs de stang zorgt dat tandwiel en stang samen draaien, maar de stang kan vrij schuiven. Druk het pedaal in en de hefbomen duwen de stang omlaag, terwijl de tandwielen hem blijven draaien.",
    "Probeer het pedaal half in te drukken, dan helemaal omlaag, en kijk hoe de boor omlaag gaat terwijl hij draait."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Het frame, de vloer en de standaard voor het pedaal zijn toegevoegd zodat het blijft staan. Het aantal tanden, de maten en hoe ver de boor omlaag kan zijn verzonnen. De groef en de spie in het kleine tandwiel zijn verborgen, dus alleen een streep op de stang toont de groef.",
  values: {},
  text: "Boormachine. Door het grote kegeltandwiel wordt ronddraaiende beweging gegeven aan de verticale boorstang, die door het kleine kegeltandwiel schuift maar door een spie en groef gedwongen wordt ermee mee te draaien, en door een trapper verbonden met de bovenste hefboom omlaag wordt gedrukt."
});
