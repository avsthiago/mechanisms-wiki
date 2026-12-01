M507.tr(438, {
  title: "Barkers molen",
  lede: "Water dat in een trechter wordt gegoten, stroomt door een holle rechtopstaande as en uit de uiteinden van gebogen armen. Terwijl de stralen de ene kant op schieten, wordt de hele as de andere kant op geduwd en draait rond. Zo verandert water dat van een hoogte valt in een draaiende as.",
  alt: "Een holle rechtopstaande as met bovenop een trechter en vier gebogen armen dicht bij de onderkant, staand op een blok. Een beugel aan een muur houdt hem stabiel. Water stroomt in de trechter en spuit uit de uiteinden van de armen.",
  parts: {
    funnel: { name: "Trechter", note: "Vangt het water op en stuurt het omlaag de as in. Hij draait met de as mee." },
    shaft: { name: "Holle as", note: "Een rechtopstaande pijp die onderaan op een punt rust, zodat hij gemakkelijk draait. Kijk naar de rode streep om hem te zien draaien." },
    arms: { name: "Gebogen armen", note: "Pijpen die het water zijwaarts naar buiten voeren. Elk eindigt in een bocht die de straal langs de cirkel laat schieten, niet recht naar buiten." }
  },
  controls: { flow: { label: "Water erin gegoten", presets: { 1: "Een straaltje", 3: "Gelijkmatig", 5: "Vol" } } },
  readouts: { q: "Water", w: "As" },
  how: [
    "Water dat in de trechter wordt gegoten, valt door de holle as in vier armen. Aan het eind van elke arm buigt de pijp, dus het water spuit zijwaarts uit, langs de cirkel.",
    "Het water wordt de ene kant op geduwd, dus het duwt de arm de andere kant op terug. Dat heet reactie. Elk van de vier armen wordt de andere kant op geduwd dan zijn straal en de as draait op zijn punt.",
    "Meer water betekent sterkere stralen en een snellere draai. Probeer een straaltje, dan vol gieten, en vergelijk hoe snel de rode streep rondgaat."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De muur, zijn beugel, het blok onder de as en de goot zijn verzonnen, zodat de molen blijft staan. De waterdruppels zijn eenvoudige stippen die door hun eigen gewicht vallen. Hoe de as versnelt is vereenvoudigd: de duw van de stralen wordt in evenwicht gehouden door een kleine weerstand.",
  text: "Barkers molen of reactiemolen. De draaiende beweging van de centrale holle as wordt verkregen door de reactie van het water dat uit de uiteinden van zijn armen ontsnapt, waarbij de draaiing in de tegengestelde richting van het ontsnappen plaatsvindt."
});
