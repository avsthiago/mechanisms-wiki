M507.tr(64, {
  title: "Springende nok",
  lede: "Een wormwiel draait langzaam en gelijkmatig, maar de nok ervoor staat stil en springt dan vooruit. Een pen en een holle as met een half weggesneden uiteinde laten de nok het wiel vooruitlopen. Zo ontstaat uit een trage, gelijkmatige aandrijving een snelle, plotselinge beweging.",
  alt: "Een tandwiel staat rechtop met een schroef op een horizontale as eronder. Voor het wiel zit een rode nok in de vorm van een D. Een lange gele hefboom ligt over de bovenkant van de nok, en een krullende bladveer erboven drukt de hefboom erop.",
  parts: {
    worm: { name: "Worm", note: "Een schroef op de aandrijfas, ook wel schroef zonder einde genoemd. Elke omwenteling brengt het wiel één tand verder." },
    wheel: { name: "Wormwiel", note: "Draait langzaam en stopt nooit. Zijn as draagt aan het voorste eind een korte pen. Die pen duwt de nok." },
    sleeve: { name: "Holle as", note: "Een buis die vrij om de as van het wiel draait. De helft van het voorste eind is weggesneden, zodat de pen een halve omwenteling ruimte heeft." },
    cam: { name: "Nok", note: "Vast op de holle as. Zijn rand loopt aan de ene kant langzaam op en valt aan de andere kant recht omlaag. Kijk hoe hij springt." },
    lever: { name: "Hefboom", note: "Draait op een pen aan zijn linkereind. Zijn wieltje, een rol genoemd, rijdt op de rand van de nok." },
    spring: { name: "Veer", note: "Een platte strook veerkrachtig staal, links vastgezet. Hij drukt de hefboom op de nok." }
  },
  controls: {},
  readouts: { wheel: "Wiel", cam: "Nok", jumps: "Sprongen" },
  speed: { label: "Worm", unit: " tpm" },
  how: [
    "De worm draait het wiel langzaam rond, en de as van het wiel draait mee. Een pen op die as duwt tegen de rand van de holle as, dus de nok kruipt ook rond. Onderweg tilt de nok de rol op en buigt hij de veer.",
    "Net voorbij het hoogste punt bereikt de rol de rechte kant van de nok. Nu duwt de veer de nok vooruit in plaats van hem tegen te houden. De nok springt bijna een halve omwenteling op eigen kracht, veel sneller dan de pen. Daarna wacht hij stil tot de pen hem inhaalt en weer duwt.",
    "De uitsnijding in de holle as geeft de nok ruimte om vooruit te lopen. Zet de snelheid heel laag en kijk hoe de ruimte tussen de pen en de rand van de uitsnijding bij elke sprong groter wordt."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De plaat, de lagers, het blok dat de veer vasthoudt, de afmetingen en het aantal tanden zijn verzonnen. De vorm van de nok volgt de tekening. De hefboom en de rol worden gewichtloos genoemd, en de nok komt na zijn sprong tot rust door een beetje verzonnen wrijving.",
  values: {},
  text: "Een andere inrichting van springende beweging. De beweging wordt doorgegeven aan het wormwiel, B, door een worm of schroef zonder einde onderaan, die vastzit op de aandrijfas. Op de as die het wormwiel draagt werkt een andere holle as, waarop de nok, A, is vastgemaakt. Een kort stuk van deze holle as is half weggesneden. Een pen, vastgemaakt in de as van het wormwiel, draait de holle as en de nok, terwijl de veer die op de nok drukt de holle as tegen de pen houdt, tot hij een eindje verder komt dan op de figuur is getoond. Dan, doordat de richting van de druk door de bijzondere vorm van de nok verandert, valt deze plotseling omlaag, onafhankelijk van het wormwiel, en blijft in rust tot de pen hem inhaalt, waarna dezelfde werking zich herhaalt."
});
