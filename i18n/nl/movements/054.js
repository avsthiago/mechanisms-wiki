M507.tr(54, {
  title: "Sterrad",
  lede: "Een klein tandwiel draait gelijkmatig één kant op, maar het grote wiel draait de ene kant op en dan weer terug. Het kleine wiel werkt op de voorkant van een ring van staven, glipt dan door een opening en werkt op de achterkant. Mangels, machines die nat wasgoed tussen rollen persen, gebruikten dit om de stof heen en weer te rollen.",
  alt: "Een groot, rechtopstaand wiel met vier spaken en een ring van staven langs de rand, als de sporten van een ladder die tot een cirkel is gebogen. Een klein tandwiel onderaan ligt dwars over de ring, met zijn as naar beneden door een plaat met gleuf naar een kruk. In de ring zit een opening waar geen staven zijn.",
  parts: {
    pinion: { name: "Rondsel", note: "Het kleine tandwiel. Het draait altijd dezelfde kant op. Zijn tanden grijpen de staven van de ring, eerst van voren en later van achteren." },
    wheel: { name: "Sterrad", note: "Het grote wiel. Het draait de ene kant op, stopt en draait terug." },
    bars: { name: "Ring van staven", note: "Staven geplaatst als spaken tussen twee randen. Er is een opening waar een paar staven ontbreken. Kijk hoe het rondsel om de laatste staaf heen de opening in gaat." },
    guide: { name: "Plaat met gleuf", note: "Ze staat stil. De as van het rondsel glijdt heen en weer in de gleuf, zodat het rondsel van de voorkant van de ring naar de achterkant kan." },
    crank: { name: "Kruk", note: "De handgreep die het rondsel draait. In een echte machine zou een motor of een waterrad dat doen." }
  },
  controls: { ring: { label: "Ring van staven", options: { full: "Bijna helemaal rond", half: "Half rond" } } },
  readouts: { in: "Rondsel", out: "Wiel" },
  how: [
    "Draai aan de kruk en het kleine tandwiel, een rondsel genoemd, draait mee. Het ligt dwars over de ring met zijn tanden tussen de staven. Aan de voorkant van de ring duwt het de staven zijwaarts, dus draait het wiel.",
    "Als de laatste staaf bij het rondsel komt, zwaait het rondsel om die staaf heen de opening in en komt achter de ring uit. Nu duwen zijn tanden tegen de achterkant van de staven. Het draait nog steeds dezelfde kant op, maar de achterkant van de staven beweegt de andere kant op, dus gaat het wiel terug. Een minteken in de aanduiding betekent de andere kant op. De as van het rondsel glijdt in de gleuf van de groene plaat om van kant te wisselen.",
    "Probeer Bijna helemaal rond, dan Half rond. Kijk hoe ver het wiel draait voordat het teruggaat."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown tekent de ring zonder opening, maar het rondsel heeft er een nodig om van voren naar achteren te komen, dus er is een opening gemaakt en de buitenrand is daar gesplitst. Brown tekent ook een tweede klein tandwiel links; de tekening toont niet wat het doet, dus het is weggelaten. De kruk, de plaat met gleuf, de paal achter het wiel, de voet, de maten en het aantal staven zijn verzonnen. De halve ring is toegevoegd om te laten zien wat de lengte van de ring verandert.",
  values: {},
  text: "Mangel- of sterrad, om een heen en weer gaande draaibeweging voort te brengen."
});
