M507.tr(213, {
  title: "Horlogestop, tweede soort",
  lede: "Een stop die ervoor zorgt dat de veer van een horloge maar een bepaald aantal omwentelingen kan worden opgewonden, en dan de sleutel blokkeert. Een pen op het opwindwiel zet een stopwiel per omwenteling één tand verder. Het stopwiel heeft maar een paar tanden, en zijn gladde rand houdt de pen tegen.",
  alt: "Een ring bovenaan met een smalle snede van de bovenrand naar het midden, en een korte rij vierkante tanden langs de onderrand. Eronder een wiel met zaagtanden helemaal rond en een vierkant uiteinde aan de as. Een kleine rode pen op het onderste wiel zit in een opening tussen twee tanden van de ring.",
  parts: {
    drive: { name: "Palrad", note: "Het wiel op de veeras, dat door de sleutel wordt gedraaid. De zaagtanden zijn voor de pal die de veer vasthoudt, en die is niet getekend. Let op de rode pen op het vlak." },
    driven: { name: "Stopwiel", note: "Een ring met een korte rij tanden op een deel van de rand. De rest van de rand is glad. De snede naar het midden zorgt dat hij strak om zijn ronde stift klemt." },
    crank: { name: "Opwindsleutel", note: "De sleutel waarmee het horloge wordt opgewonden. Hij past op het vierkante uiteinde van de as." }
  },
  readouts: { wound: "Opgewonden", state: "Sleutel" },
  how: [
    "Draai aan de sleutel en het onderste wiel draait mee. Bij elke omwenteling duikt de pen één keer in een opening tussen twee tanden van de ring. Hij duwt de ring één tand verder en komt er dan weer uit. De rest van de tijd blijft de ring waar hij is achtergelaten.",
    "De ring heeft maar een paar openingen. Als de laatste voorbij is, komt de pen niet meer in een opening maar tegen de gladde rand van de ring. Hij drukt recht naar het midden van de ring, en dat kan hem niet draaien. Zo stopt de sleutel.",
    "Laat het lopen en kijk hoe de omwentelingen oplopen tot de sleutel stopt. Dan draait hij de andere kant op, terwijl de veer afloopt, en de gladde rand aan de andere kant houdt hem weer tegen. Tel de omwentelingen tussen de twee stops."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown noemt het alleen een andere soort stop. Hier is het kleine cirkeltje dat hij tussen de tanden tekent gelezen als een pen op het onderste wiel. De snede in de ring is gelezen als een manier om hem om zijn stift te laten klemmen, zodat wrijving hem tussen de duwen door stilhoudt. De sleutel, de stift, de plaat die de assen draagt en de maten zijn verzonnen. De pal voor de zaagtanden is weggelaten, zoals in de tekening. De veer is ook weggelaten, dus het model draait gewoon terug om het afwinden te laten zien.",
  values: { " turns": " omwentelingen", "Stopped": "Gestopt", "Winding": "Opwinden", "Unwinding": "Afwinden" },
  text: "Een andere soort stop voor hetzelfde doel."
});
