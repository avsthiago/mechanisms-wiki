M507.tr(269, {
  title: "Tandheugels met gedeeltelijke tanden die een tandwiel draaien",
  lede: "Een frame schuift gelijkmatig de ene kant op en dan terug. Het heeft korte getande staven langs zijn boven- en onderrand, met gladde stukken ertussen. Een tandwiel in het frame draait de ene kant op als een bovenste staaf het duwt en de andere kant op als een onderste dat doet.",
  alt: "Een lang rechthoekig frame met een venster erin, rechts open naar een handvat dat eindigt in een platte plaat. Korte getande staven zitten met tussenruimten langs de boven- en onderrand van het venster. Een rond tandwiel met vier spaken zit erin en grijpt in een staaf.",
  parts: {
    frame: { name: "Frame en staven", note: "Een frame dat in een gelijkmatig tempo naar links en rechts schuift. Het heeft korte staven met tanden, elk een tandheugel. De tanden bedekken maar een deel van elke staaf." },
    gear: { name: "Tandwiel", note: "Een tandwiel met tanden rondom. Het blijft op één plek en draait. Kijk naar de rode streep om te zien welke kant het op gaat." },
    handle: { name: "Handvat", note: "De staaf en plaat rechts. Wat hier duwt, beweegt het frame." }
  },
  readouts: { x: "Frame", a: "Tandwiel" },
  speed: { label: "Slagen van het frame", unit: " per min" },
  how: [
    "Het frame schuift in een gelijkmatig tempo voort. Een getande staaf op de bovenrand ontmoet het tandwiel en duwt de bovenkant ervan opzij, dus het tandwiel draait de ene kant op. Als die staaf ophoudt, stopt het tandwiel.",
    "Daarna bereikt een getande staaf op de onderrand het tandwiel. Hij duwt de onderkant van het tandwiel in dezelfde richting als waarin het frame beweegt, dus het tandwiel draait nu de andere kant op. Het frame verandert nooit van tempo. Alleen de staaf die het tandwiel raakt, verandert.",
    "Kijk naar de rode streep. Hij draait, stopt, draait dan terug, steeds opnieuw. De staven zitten ver genoeg uit elkaar dat de boven- en onderkant het tandwiel nooit tegelijk raken. Dat zou het vastzetten."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Het tandwiel, de getande staven en het frame zijn zoals getekend. De staven zijn wijder uit elkaar geplaatst dan in de tekening, zodat de boven- en onderkant het tandwiel nooit tegelijk raken. De plaat erachter, de plank onder het frame, de lengte van het handvat, de grootte van de tanden en de lengte van de slag zijn verzonnen.",
  values: {},
  text: "Voortdurende rechtlijnige beweging van het frame met verminkte tandheugels geeft een afwisselende draaiende beweging aan het rechte tandwiel."
});
