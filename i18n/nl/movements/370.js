M507.tr(370, {
  title: "Beweging voor het polijsten van spiegels",
  lede: "Een machine die een spiegel in steeds wisselend patroon over een polijstbed wrijft. Een kruk zwaait een lange staaf, en de spiegel rijdt mee op de staaf. Een pal, een klein haakje dat een tand duwt, draait de spiegel bij elke omwenteling een beetje verder, zodat geen twee slagen op dezelfde manier wrijven.",
  alt: "Van boven gezien: een kruk onder een vaste bovenrail zwaait de top van een lange staaf, waarvan het onderste eind tussen twee pennen op een onderrail schuift. Onder de staaf draagt een getand palrad een vierkante spiegel die op een licht polijstbed ligt. Een hefboom en pal naast het wiel worden bewogen door een stang vanaf een schijf op de krukas. Een donkere lijn op het bed toont het pad van een rode vlek op de spiegel.",
  parts: {
    crank: { name: "Kruk en handvat", note: "Wordt gedraaid door het handvat bovenop. Eronder drijft een arm de staaf aan en een schijf buiten het midden, een excentriek, bedient de pal." },
    bar: { name: "Lange staaf", note: "De top is aan de kruk vastgepend. Het onderste eind schuift tussen twee pennen, dus de staaf schuift en zwaait tegelijk." },
    ratchet: { name: "Palrad", note: "Een wiel met zaagtanden op een stift onder de staaf. De spiegel zit eraan vast." },
    click: { name: "Pal en hefboom", note: "Een hefboom met een pal, bewogen door een stang vanaf het excentriek. Eén keer per omwenteling duwt de pal het wiel een tand verder." },
    mirror: { name: "Spiegel", note: "Ligt met de glaskant omlaag op het polijstbed. Kijk naar de rode vlek: zijn pad wordt op het bed getekend." },
    bed: { name: "Polijstbed", note: "Een plat bed bedekt met doek en polijstpoeder. Het blijft stilstaan terwijl de spiegel eroverheen wrijft." }
  },
  controls: { teeth: { label: "Tanden op het wiel" } },
  readouts: { n: "Slagen", turn: "Spiegel gedraaid" },
  viewLabels: { front: "Van boven, zoals getekend" },
  how: [
    "Draai aan het handvat en de top van de staaf gaat rond in een cirkel. Het onderste eind kan alleen tussen de twee pennen schuiven. De staaf schuift dus heen en weer en zwaait tegelijk zijwaarts, en de spiegel schuurt in een lange lus over het bed.",
    "Als dat alles was, zou de spiegel eeuwig dezelfde lus volgen. Maar het excentriek trekt de palhefboom eens per omwenteling heen en weer. Bij elke duw schuift de pal het palrad een tand verder. De spiegel draait mee, dus de volgende lus wrijft onder een nieuwe hoek.",
    "Kijk hoe de lijn op het bed zich rond het midden vult. Probeer 12 tanden, dan 20. Minder tanden betekent een grotere draai per slag, dus het patroon komt eerder rond."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De palen onder de rails, het polijstbed, de maten en het aantal tanden zijn verzonnen. Het excentriek is groot getekend, met zijn middelpunt dicht bij de krukpen, zodat de pal net iets meer dan een tand zwaait. De pennen laten de staaf wat speling, en de staaf is gecentreerd tussen ze getoond. Niets houdt het wiel tussen de duwen vast behalve de wrijving van de spiegel op het bed.",
  values: {},
  text: "Beweging voor het polijsten van spiegels, waarvan het wrijven zo veel mogelijk moet variëren. Het handvat draait de kruk waaraan de lange staaf en het daaraan verbonden palrad zijn gekoppeld. De spiegel is stevig aan het palrad bevestigd. De lange staaf, die door pennen in de onderste rail wordt geleid, heeft zowel een langsbeweging als een slingerende beweging, en het palrad wordt met tussenpozen laten draaien door een pal die wordt bediend door een excentriek op de krukas, en dus heeft de spiegel een samengestelde beweging."
});
