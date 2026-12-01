M507.tr(377, {
  title: "Tredmolen",
  lede: "Een persoon klimt op treden aan de buitenkant van een grote trommel. Zijn gewicht draait de trommel, als iemand op een trap zonder einde. Een tandwiel op de as geeft de draaiing door aan een machine, zoals een pomp of een molen.",
  alt: "Een grote trommel die op zijn zij ligt, bedekt met planken. Een persoon houdt een leuning vast en stapt de planken op de voorkant van de trommel op. Aan het linker eind van de trommel draait een groot tandwiel op de as een klein tandwiel.",
  parts: {
    person: { name: "Persoon", note: "Stapt de planken op en houdt de leuning vast. Zijn gewicht draait de trommel." },
    drum: { name: "Trommel met planken", note: "Een breed wiel met houten treden rondom zijn rand. De rode streep op een plank toont hoe snel het draait." },
    gears: { name: "Tandwielen en as", note: "Het grote aandrijftandwiel draait met de trommel mee en drijft het kleine gedreven tandwiel aan, de uitgang. Kijk naar zijn rode streep." }
  },
  controls: { pos: { label: "Waar de persoon stapt", presets: { "30": "Dicht bij de top", "38": "Halverwege omlaag", "45": "Ver langs de zijkant omlaag" } } },
  speed: { label: "Snelheid van de trommel" },
  readouts: { d: "Trommel", g: "Klein tandwiel", t: "Draaikracht" },
  how: [
    "De persoon staat op een plank en houdt de leuning vast. Zijn gewicht duwt de plank omlaag, dus de trommel draait en de volgende plank komt onder zijn andere voet omhoog. Hij stapt de hele tijd omhoog maar blijft op dezelfde plek.",
    "De draaikracht hangt af van waar hij staat. Helemaal bovenaan duwt zijn gewicht recht naar de as en draait niets. Hoe verder om de voorkant hij staat, hoe meer zijn gewicht de trommel rond trekt. Het grote tandwiel heeft twee keer zoveel tanden als het kleine, dus het kleine draait twee keer zo snel.",
    "Probeer dicht bij de top te staan, dan ver langs de zijkant omlaag, en kijk naar de draaikracht. Verander dan de snelheid van de trommel en zie hoe snel de voeten moeten bewegen."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De as, de twee lagers, de basis en het kleine uitgangstandwiel zijn verzonnen. Ook de schuine palen die de leuning dragen, en de maten van de trommel, de planken en de tandwielen. De persoon is een eenvoudige blokkerige figuur. Hij loopt gelijkmatig, een stap per plank, en blijft staan waar je hem zet.",
  values: {},
  text: "De tredmolen, in sommige landen gebruikt in gevangenissen om tot dwangarbeid veroordeelde misdadigers te oefenen, en gebruikt voor het malen van graan enzovoort; draait door het gewicht van personen die op trapplanken aan de omtrek stappen. Dit is waarschijnlijk een Chinese uitvinding, en wordt in China nog steeds gebruikt om water voor irrigatie op te voeren."
});
