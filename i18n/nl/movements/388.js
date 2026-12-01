M507.tr(388, {
  title: "Aanvoerrollen van een schaafmachine",
  lede: "Een plank wordt door een schaafmachine getrokken tussen twee rollen. De gladde rol eronder houdt hem omhoog. De getande rol erboven bijt erin en duwt hem vooruit.",
  alt: "Een lange plank tussen twee rollen. De onderste rol is groot en glad. De bovenste rol heeft tanden rond zijn rand en drukt op de bovenkant van de plank.",
  parts: {
    lower: { name: "Gladde rol", note: "Een grote gladde rol onder de plank. Hij wordt door de machine gedraaid en voert de plank vooruit. Kijk naar de rode streep op zijn vlak." },
    upper: { name: "Getande rol", note: "Een kleinere rol met tanden. Hij drukt op de plank en zijn tanden grijpen het hout. De plank laat hem draaien." },
    board: { name: "Plank", note: "Het hout dat wordt aangevoerd. Het beweegt naar rechts. Het rode merkteken op zijn vlak reist mee." }
  },
  controls: { t: { label: "Dikte van de plank", options: { "16": "Dun", "28": "Middel", "44": "Dik" } } },
  readouts: { bd: "Plank", lo: "Gladde rol", up: "Getande rol" },
  how: [
    "De plank schuift naar rechts tussen de twee rollen. De gladde rol draait rechtsom eronder. De getande rol draait de andere kant op erboven. Beide rollen raken de plank.",
    "De gladde rol wordt aangedreven, dus hij duwt de plank vooruit door ertegen te wrijven. De tanden van de bovenste rol graven zich in het hout, dus ze kunnen niet slippen. De plank laat de getande rol draaien. De getande rol is kleiner, dus hij draait sneller dan de gladde.",
    "Probeer een dunne plank en dan een dikke. De bovenste rol rijdt omhoog op de dikke plank, zodat hij altijd op het hout drukt. De snelheden van de rollen veranderen niet."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening, die alleen de rollen en de plank toont. De zijplaten die de assen houden zijn toegevoegd, en de veer of het gewicht dat de getande rol omlaag drukt is weggelaten. De tanden raken hier alleen de plank. In een echte machine graven ze zich een beetje in. De plank is lang getekend en de merktekens erop tonen dat hij beweegt.",
  values: {},
  text: "Aanvoerbeweging van Woodworth's schaafmachine, een gladde draagrol en een getande bovenrol."
});
