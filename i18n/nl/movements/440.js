M507.tr(440, {
  title: "Schommelende trog",
  lede: "Een trog die in twee helften is verdeeld, schommelt op een pen als een wip. Een gelijkmatige waterstroom vult de ene helft tot haar gewicht de trog doet kantelen. Het water stroomt eruit en de andere helft komt onder de stroom. De trog blijft zelf schommelen en kan gebruikt worden om water te tellen.",
  alt: "Een lange trog die in het midden is verdeeld, in evenwicht op een pen tussen twee rechtopstaande palen op een voet. Water valt uit een goot op de hoge helft terwijl de lage helft haar water uitgiet.",
  parts: {
    frame: { name: "Frame", note: "De voet en twee palen die de pen vasthouden waarop de trog draait. Het beweegt niet." },
    trough: { name: "Trog", note: "Twee open bakken aan elkaar. Hij kantelt de ene kant op, dan de andere, en elke helft giet haar water uit als ze laag komt." },
    ridge: { name: "Rug", note: "De bovenrand van de wand tussen de helften. Kijk hoe hij zwaait: het water valt aan de ene of de andere kant ervan." }
  },
  controls: { flow: { label: "Water erin gegoten", presets: { 1: "Een straaltje", 2: "Gelijkmatig", 4: "Veel" } } },
  readouts: { t: "Helling", n: "Kantelingen", o: "Water eruit" },
  how: [
    "Water valt uit de goot op de hoge helft van de trog. De helft heeft een gesloten uiteinde bij de pen, dus het water verzamelt zich daar. Naarmate ze zich vult, trekt haar gewicht die kant omlaag.",
    "Als het gewicht wint, kantelt de trog en stopt tegen een blok. De volle helft is nu laag en haar water loopt uit het open uiteinde. Op hetzelfde moment zwaait de rug over, zodat de stroom in de andere helft valt, die nu hoog is.",
    "Die helft vult zich en kantelt op haar beurt, enzovoort. Elke kanteling levert ongeveer evenveel water, dus de kantelingen tellen meet het water. Probeer een straaltje, dan veel, en vergelijk hoe vaak hij kantelt."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De voet, de palen, de blokken die de trog tegenhouden en de goot zijn verzonnen, zodat hij blijft staan. De voorwand van de trog is doorzichtig gemaakt, zodat je het water kunt zien. Het gewicht van de trog en de hoeveelheid water die nodig is om hem te laten kantelen zijn gekozen zodat het schommelen werkt. De waterstand is uitgerekend uit hoe het water zich in de gekantelde helften nestelt.",
  text: "Stelt een trog voor die dwars in gelijke delen is verdeeld en op een as wordt gedragen door een frame eronder. Door de val van water dat de ene kant van de verdeling vult, komt de trog in trilling om zijn as, en op hetzelfde moment dat hij het water uitgiet, wordt de tegenoverliggende kant onder de stroom gebracht en gevuld, wat op dezelfde manier de trilling van de trog terug veroorzaakt. Dit is als watermeter gebruikt."
});
