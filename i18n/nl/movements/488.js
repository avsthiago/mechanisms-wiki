M507.tr(488, {
  title: "Scheepsschroef",
  lede: "Twee gedraaide bladen op een as aan de achterkant van een boot. Elk blad is een kort stuk van een schroefdraad. Terwijl het draait, schroeft het zich vooruit door het water, als een bout die in een moer draait, en duwt zo de boot voort.",
  alt: "Een schroef met twee brede bladen op een horizontale as, van opzij gezien. Blauwe stippen stromen er van links naar rechts langs en gaan erachter sneller.",
  parts: {
    blades: { name: "Bladen", note: "Twee brede bladen, elk een plak van een schroefdraad. Hun schuinte duwt het water naar achteren terwijl ze draaien." },
    hub: { name: "Naaf", note: "De dikke kop die de bladen op de as houdt. Kijk naar de rode streep om hem rond te volgen." },
    shaft: { name: "As", note: "Komt uit de achterkant van de boot. De motor laat hem draaien." }
  },
  controls: { pitch: { label: "Spoed", options: { "200": "Fijn", "330": "Zoals getekend", "520": "Grof" } } },
  readouts: { p: "Voortgang per omwenteling", v: "Boot" },
  viewLabels: { side: "Van voren" },
  how: [
    "Kijk naar een blad. Het is niet vlak maar gedraaid, als een korte draai van een schroef. Terwijl de as draait, zwiepen de schuine vlakken door het water en schuiven het naar achteren, naar rechts. Kijk hoe de stippen achter de bladen versnellen.",
    "Een schroef in een moer schuift bij elke omwenteling een draad verder. De scheepsschroef probeert hetzelfde in het water te doen, dus elke omwenteling zou de boot een draai van het blad vooruit moeten brengen. Die afstand heet de spoed. Het water geeft een beetje mee, dus de boot beweegt iets minder. Dat verlies heet slip.",
    "Probeer een grove spoed. De bladen staan steiler, dus elke omwenteling brengt de boot verder, maar elke omwenteling is zwaarder werk voor de motor. Een fijne spoed draait makkelijk maar brengt de boot minder ver. Vergelijk hoe snel de stippen vertrekken."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De afmetingen en de precieze kromming van de bladen zijn verzonnen. De stroom volgt een eenvoudige regel: het water bereikt de bladen met de snelheid van de schroef en vertrekt sneller dan het kwam. De slip is op een kwart gezet.",
  values: {},
  text: "Scheepsschroef. De bladen zijn delen van een schroefdraad, en hun omwenteling in het water heeft hetzelfde effect als het werken van een schroef in een moer: beweging in de richting van de as, en zo het voortdrijven van het schip."
});
