M507.tr(49, {
  title: "Palraderen die één kant op draaien vanuit een wippende as",
  lede: "Een liggende as wipt heen en weer, als een pomphandvat. Twee palraderen maken van dat wippen een gelijkmatige draaiing van een rechtopstaande as. De rechtopstaande as draait altijd dezelfde kant op, welke kant de handgreep ook zwaait.",
  alt: "Twee kegeltandwielen staan tegenover elkaar op een liggende as en grijpen allebei in een kegeltandwiel op een rechtopstaande as erboven. Buiten elk zijwiel zit een palrad, en een arm op de as draagt een pal die erop rust. Een handgreep hangt aan het midden van de liggende as.",
  parts: {
    shaft: { name: "Wippende as", note: "De handgreep wipt deze as de ene kant op, dan de andere. De twee armen zitten eraan vast en zwaaien mee." },
    gears: { name: "Zijwielen en palraderen", note: "Twee tandwielen die los op de wippende as zitten. Elk heeft een wiel met schuine tanden vastgemaakt, een palrad genoemd." },
    pawl: { name: "Palen", note: "Een pal is een vinger die op de tanden van het palrad rust. Hij duwt de ene kant op en glijdt de andere kant over. Kijk naar degene die rood wordt: die duwt." },
    top: { name: "Aangedreven as", note: "De rechtopstaande as, om de beurt gedraaid door beide zijwielen. De donkere wijzer toont dat hij altijd dezelfde kant op gaat." }
  },
  controls: { swing: { label: "Zwaai van de handgreep", presets: { 15: "Piepklein", 40: "Klein", 90: "Breed" } } },
  speed: { label: "Wipsnelheid", unit: " per min" },
  readouts: { in: "Handgreep", out: "Rechtop" },
  how: [
    "De handgreep wipt de liggende as de ene kant op, dan de andere. Twee schuine tandwielen zitten los op die as, tegenover elkaar. Beide grijpen in een derde tandwiel op de rechtopstaande as. Elk los wiel heeft een wiel met schuine tanden vastgemaakt, een palrad genoemd.",
    "Een arm aan elk uiteinde van de wippende as draagt een vinger die een pal heet. Als de as de ene kant op zwaait, pakt de ene pal een tand van het palrad en duwt zijn tandwiel rond. De andere pal glijdt omhoog langs de schuine tanden en klikt eroverheen. Als de as terugzwaait, wisselen de palen van taak. De twee tandwielen zitten aan tegenovergestelde kanten van het rechtopstaande wiel, dus beide duwen draaien het dezelfde kant op.",
    "De pal die duwt wordt rood. Na elke richtingswisseling is er een korte wachttijd terwijl de pal terugvalt op een tand. Probeer de zwaai Piepklein. De palen kunnen de volgende tand niet meer bereiken, dus de rechtopstaande as staat stil. Probeer dan Breed en vergelijk."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown toont geen handgreep, dus er is er een toegevoegd om de as te laten wippen. Het frame, de staaf die de bovenkant van de rechtopstaande as vasthoudt, de schijf met de donkere wijzer, de maten en het aantal tanden zijn verzonnen. Een echte rechtopstaande as zou tussen de duwen even doorlopen. Hier stopt hij meteen.",
  values: { " turns": " omwentelingen" },
  text: "Een wisselende cirkelbeweging van de liggende as brengt een ononderbroken draaibeweging van de rechtopstaande as voort, door middel van de palraderen die aan de kegeltandwielen vastzitten, waarbij de palrandtanden van de twee wielen tegengesteld staan en de palen in tegengestelde richting werken. De kegeltandwielen en palraderen zitten los op de as, en de palen zijn bevestigd aan armen die stevig op de as zijn vastgezet."
});
