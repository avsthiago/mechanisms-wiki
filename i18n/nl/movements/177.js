M507.tr(177, {
  title: "Machines ontkoppelen, tweede vorm",
  lede: "Een pen op de ene krukarm duwt een tweede krukarm rond door een gleuf in een ring. Draai de ring zo dat de gleuf langs de arm wijst en de twee armen draaien samen. Draai hem dwars op de arm en de pen glijdt door de gleuf, zodat de tweede arm stilstaat.",
  alt: "Een lange krukarm met aan het ene uiteinde een ronde naaf en aan het andere een schijf met gleuf. De gleuf ligt dwars op de arm, met twee gebogen geleidelijnen erboven en twee eronder. Een pen van een dunne aandrijfarm zit in de gleuf.",
  parts: {
    drive: { name: "Aandrijfkruk", note: "De arm die altijd door de machine wordt gedraaid. Hij draagt de krukpen en heeft geen eigen ring." },
    driven: { name: "Aangedreven kruk", note: "De lange arm met de ring op zijn uiteinde. Hij draait alleen als de krukpen tegen de gleuf duwt." },
    wrist: { name: "Krukpen", note: "De pen op de aandrijfarm. Hij zit in de gleuf van de ring. Kijk ernaar." },
    ring: { name: "Ring met gleuf", note: "Een schijf met een rechte gleuf erdoor. Hij kan op het uiteinde van de aangedreven arm worden gedraaid. De gleuf bepaalt of de pen de arm duwt of er doorheen glijdt." }
  },
  controls: { ring: { label: "Ring", options: { coupled: "Gekoppeld", uncoupled: "Ontkoppeld" } } },
  readouts: { d: "Aandrijving", v: "Aangedreven", r: "Ring" },
  how: [
    "De aandrijfarm draait de hele tijd. Zijn pen zit in de gleuf van de ring, aan het verre uiteinde van de aangedreven arm. Met de gleuf langs de arm leunt de pen tegen de zijkant van de gleuf en duwt hij de arm rond. Beide armen draaien samen.",
    "Draai de ring nu een kwartslag. De gleuf ligt dwars op de arm, in dezelfde richting als waarin de pen reist. De pen loopt langs de gleuf en eruit aan het andere uiteinde. De aangedreven arm beweegt niet, dus de machine is ontkoppeld.",
    "Probeer gekoppeld en kijk hoe de aangedreven arm de pen oppakt en draait. Probeer dan ontkoppeld en kijk hoe hij stopt. De ring kan alleen draaien terwijl de pen erin zit, dus hij wacht tot de pen rondkomt."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown laat de aandrijfarm niet zien; er is een gewone toegevoegd. De as, het lager, het onderstel, de schijf onder de ring en alle afmetingen zijn verzonnen. Brown zegt niet hoe de ring wordt vastgehouden, dus hij ligt gewoon op de schijf. De dubbele geleidelijnen op de ring zijn erop geschilderd. De ring mag alleen draaien terwijl de pen erin zit.",
  values: { "Turning": "Draait", "Waiting": "Wacht", "Coupled": "Gekoppeld", "Uncoupled": "Ontkoppeld" },
  text: "Inrichting om machines te ontkoppelen. De pols die op de ene arm van de kruk (niet getoond) is bevestigd, geeft beweging aan de arm van de kruk die wel is afgebeeld, wanneer de gleuf van de ring op die laatste in de stand staat die in 176 is getoond. Maar wanneer de ring wordt gedraaid om de gleuf in de in 177 getoonde stand te brengen, gaat de pols door de gleuf zonder de kruk te draaien waaraan de genoemde ring is bevestigd."
});
