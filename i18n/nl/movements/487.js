M507.tr(487, {
  title: "Scheprad",
  lede: "Een groot wiel aan de zijkant van een boot, met platte planken langs de rand. Terwijl het draait, duwen de onderste planken het water naar achteren. Het water duwt terug tegen de planken, en dat drijft de boot vooruit.",
  alt: "Een wiel met spaken, met twee velgen en acht platte planken aan de buitenkant, recht van voren gezien. De onderste planken steken in het water. Blauwe stippen laten zien hoe het water naar links wordt geduwd.",
  parts: {
    buckets: { name: "Planken", note: "Platte planken, schoepen of bakken genoemd, aan de uiteinden van de spaken. Die in het water doen het duwen." },
    wheel: { name: "Wiel", note: "Naaf, spaken en twee velgen. Het wordt door de motor aangedreven. Kijk naar het rode merkteken op de velg." },
    shaft: { name: "As", note: "Komt uit de zijkant van de boot en draagt het wiel." }
  },
  controls: { boat: { label: "Boot", options: { free: "Vrij om te bewegen", tied: "Vastgebonden" } } },
  readouts: { v: "Boot", u: "Planken" },
  how: [
    "Het wiel draait in dit plaatje rechtsom. Alleen de planken onderin zitten in het water, en die bewegen naar links, naar de achterkant van de boot. Kijk naar de stippen: de planken schuiven het water naar achteren.",
    "Water naar de ene kant duwen duwt het wiel naar de andere kant, zoals wanneer je jezelf afzet tegen een muur. Zo gaat de boot vooruit, naar rechts. Het water voor het wiel lijkt voorbij te stromen, omdat de boot erdoorheen beweegt.",
    "Probeer de boot vast te binden. Nu kan hij niet bewegen, dus de planken raken stilstaand water op volle snelheid en gooien het hard naar achteren. Maak hem weer los. De boot versnelt tot de duw van de planken gelijk is aan de weerstand van het water tegen de romp."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Het water, de zijkant van de boot en de diepte van het wiel zijn verzonnen. De snelheid van de boot komt uit een eenvoudige regel: de duw groeit met hoeveel sneller de planken bewegen dan de boot.",
  values: {},
  text: "Gewoon scheprad voor het voortbewegen van schepen; de omwenteling van het wiel zorgt dat de schoepen naar achteren tegen het water drukken en zo de voorwaartse beweging van het schip veroorzaken."
});
