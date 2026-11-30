M507.tr(505, {
  title: "Planeetrondsel en kroonwiel met binnentanden",
  lede: "Een klein tandwiel op een arm loopt tussen een middentandwiel en een ring met tanden aan de binnenkant. Houd een van de twee stil en draai de arm, en de ander wordt sneller rondgedreven dan de arm.",
  alt: "Een grote ring met tanden aan de binnenkant. In het midden zit een tandwiel dat ongeveer een derde zo breed is. Een klein tandwiel zit ertussen en grijpt in beide. Een rechte arm loopt vanuit het midden over de pen van het kleine tandwiel en voorbij de ring naar buiten.",
  parts: {
    arm: { name: "Arm", note: "Draait om het midden en draagt het kleine tandwiel op een pen rond. Zijn snelheid wordt door de snelheidsschuif ingesteld." },
    sun: { name: "Middentandwiel", note: "Een tandwiel in het midden met tanden aan de buitenkant. De donkere streep laat zien dat het draait." },
    planet: { name: "Klein tandwiel", note: "Rijdt op de arm tussen het middentandwiel en de ring, en raakt beide. Het rolt over degene die wordt stilgehouden." },
    ring: { name: "Ring", note: "Een tandwiel met zijn tanden aan de binnenkant. Kijk naar het rode merkteken op zijn rand." }
  },
  controls: { hold: { label: "Stilgehouden", options: { ring: "De ring", sun: "Het middentandwiel" } } },
  readouts: { a: "Arm", s: "Middentandwiel", r: "Ring" },
  speed: { label: "Snelheid van de arm", unit: " rpm" },
  how: [
    "De ring wordt stilgehouden en de arm draait. Het kleine tandwiel rolt langs de binnenkant van de ring. Terwijl het rolt, draait het om zijn pen, en zijn tanden duwen het middentandwiel rond.",
    "Het middentandwiel krijgt een omwenteling doordat de arm het kleine tandwiel eromheen draagt. Het krijgt er meer door het draaien van het kleine tandwiel. De ring heeft veel meer tanden dan het middentandwiel, dus dat extra deel is groot, en het middentandwiel draait meerdere keren per omwenteling van de arm.",
    "Houd nu het middentandwiel stil en laat de ring los. Het kleine tandwiel rolt over het middentandwiel en duwt de ring. De ring is groot, dus hij draait maar een beetje sneller dan de arm. Probeer De ring, dan Het middentandwiel, en vergelijk de meters."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown laat alleen de twee tandwielen, het kleine tandwiel en de arm zien. De schijf achter de ring die hem op de middenpen houdt, de achterplaat, de voet, de afmetingen en het aantal tanden zijn verzonnen.",
  values: {},
  text: "Nog een eenvoudige vorm van het planetaire stelsel, waarin de arm, D, een rondsel, B, draagt dat zowel in een recht tandwiel, A, als in een ringvormig wiel, C, grijpt, beide concentrisch met de as van de arm. Elk van de wielen, A, C, kan stilstaan, en de omwenteling van de arm en het rondsel geeft beweging aan het andere wiel."
});
