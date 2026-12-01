M507.tr(469, {
  title: "Draaibeweging uit warm water",
  lede: "Een oud Frans idee om draaibeweging uit warm water te halen. Een schroef in een koude tank duwt lucht door een pijp omlaag en de belletjes stijgen onder een wiel in een warme tank en laten het draaien. Het wiel draait de schroef, en omdat warme lucht meer ruimte inneemt dan koude lucht, zou dit het aan de gang moeten houden.",
  alt: "Twee tanks met water naast elkaar. In de linkertank leidt een schuine schroef in een buis omlaag naar een klok. Een pijp loopt van de klok omhoog over beide tanks en omlaag onder een wiel met schoepen in de rechtertank. Tandwielen verbinden het wiel met de top van de schroef.",
  parts: {
    wheel: { name: "Luchtwiel", note: "Staat in de warme tank. Belletjes die uit de pijp opstijgen, worden aan een kant onder de schoepen gevangen en tillen die kant op. Kijk hoe de rode schoep rondgaat." },
    screw: { name: "Schroef", note: "Een spiraalvormig blad dat draait in een vaste buis in de koude tank. Zo gedraaid voert hij pakketjes lucht omlaag naar de klok onderaan." },
    gears: { name: "Tandwielen en assen", note: "Een getande ring op het wiel drijft een klein tandwiel aan. Zijn as draait de schroef via twee kegeltandwielen bovenaan." },
    pipe: { name: "Klok, buis en pijp", note: "De lucht verzamelt zich in de klok, klimt door de pijp, steekt over en komt onder het wiel naar buiten." },
    mark: { name: "Rode schoep", note: "Een schoep van het wiel, om te volgen terwijl hij draait." }
  },
  speed: false,
  controls: { tw: { label: "Warme tank", presets: { "15": "Gelijk aan de koude", "60": "Warm", "95": "Bijna kokend" } } },
  readouts: { w: "Wiel", g: "Lucht zet uit" },
  closed: "Buis",
  how: [
    "Volg de witte belletjes. De schroef in de koude tank duwt pakketjes lucht omlaag in de klok. De lucht klimt door de pijp, steekt over en borrelt onder het wiel in de warme tank naar buiten. Ze wordt links onder de schoepen gevangen en laat die kant opdrijven, dus het wiel draait. Het wiel drijft via de tandwielen de schroef aan.",
    "Waarom zou het kunnen blijven draaien? Lucht zet uit als ze warm wordt. De schroef duwt koude lucht omlaag, maar het wiel wordt getild door dezelfde lucht nadat ze is opgewarmd en uitgezet. Grotere belletjes tillen harder, dus het wiel krijgt iets meer terug dan het uitgeeft. Dit is eigenlijk een warmtemachine, zoals een stoommachine, en hij draait alleen zolang de ene tank warmer blijft dan de andere. Brown wijst erop dat niemand zegt hoe dat gebeurt. Wrijving in de onderdelen neemt het grootste deel van de kleine winst op.",
    "Probeer een bijna kokende tank en maak hem daarna even warm als de koude. Zonder verschil in warmte zet de lucht niet uit en vertraagt het wiel tot stilstand. Kies Gesloten om de buis en de klok te zien zoals ze van buiten eruitzien."
  ],
  note: "Dit model is nagebouwd naar Brown's beschrijving en tekening. De steunen voor de assen, de voeten van de klok, de vorm van de schoepen en alle maten zijn verzonnen. De machine is getekend zoals Brown hem laat zien. De snelheid waarop hij uitkomt is niet uit echte krachten berekend. Hier draait hij gewoon sneller naarmate de warme lucht meer uitzet, na aftrek van een verzonnen deel voor wrijving, en stopt hij als er te weinig is. Als hij is gestopt en de tank weer warm wordt gemaakt, geeft het model de schroef met de hand een draai om hem te starten, zoals Brown zegt dat hij gestart moet worden.",
  values: { " rpm": " rpm" },
  text: "Franse uitvinding om draaibeweging te verkrijgen uit verschillende temperaturen in twee waterlichamen. Twee bakken bevatten water: dat links heeft de natuurlijke temperatuur en dat rechts een hogere. Rechts zit een waterrad dat met een Archimedische schroef links is gekoppeld. Vanuit de spiraalschroef van de laatste loopt een pijp over en naar de onderkant van het wiel. De machine wordt gestart door de schroef de andere kant op te draaien dan om water te heffen, waardoor lucht omlaag wordt geperst, die in de buis opstijgt, oversteekt en daalt, en het wiel in beweging brengt; en doordat haar volume bij verandering van temperatuur toeneemt, houdt zij, zo wordt gezegd, de machine in beweging. Wij zijn niet ingelicht hoe het temperatuurverschil moet worden gehandhaafd."
});
