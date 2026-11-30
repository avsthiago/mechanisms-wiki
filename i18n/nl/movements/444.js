M507.tr(444, {
  title: "Hydraulische ram",
  lede: "Water dat uit een tank omlaag stroomt, wordt telkens plotseling gestopt. Elke keer perst zijn duw een beetje water omhoog in een vat vol lucht. De samengeperste lucht gooit een straal hoger dan de tank waar het allemaal vandaan kwam, zonder pomp en zonder motor.",
  alt: "Opengewerkte tekening. Een tank linksboven voedt een pijp die omlaag en langs de bodem naar een kast loopt. Op de kast zitten twee kleppen: rechts een afvoerklep met een kogelgewicht, links een klep die uitkomt in een rond vat vol lucht boven water. Een dunne pijp stijgt uit het water door de bovenkant van het vat en gooit een straal. Alles staat in een ondiep bassin met water.",
  parts: {
    body: { name: "Tank en aanvoerpijp", note: "Water valt uit de tank door deze lange pijp. Het bewegende water erin doet het werk." },
    waste: { name: "Afvoerklep", note: "Hangt door zijn gewicht open en laat water in het bassin lopen. Als het water snel genoeg stroomt, wordt hij omhoog gesleurd en slaat dicht. Kijk naar de rode kogel." },
    delivery: { name: "Persklep", note: "Laat water omhoog in het luchtvat maar nooit terug. Hij gaat open vlak nadat de afvoerklep dichtslaat." },
    vessel: { name: "Luchtvat en straalpijp", note: "Lucht die bovenin opgesloten zit, wordt samengeperst als een veer. Ze blijft tussen de slagen door water uit de straalpijp duwen." }
  },
  controls: { w: { label: "Gewicht op de afvoerklep", options: { light: "Licht", medium: "Middel", heavy: "Zwaar" } } },
  speed: { label: "Tijdsnelheid" },
  closed: "Ram",
  readouts: { jet: "Top van de straal", v: "Stroom in de pijp", b: "Slagen" },
  how: [
    "De tank staat boven het bassin. Water stroomt door de lange pijp en uit de afvoerklep rechts. Het gaat steeds sneller. Als het snel genoeg stroomt, sleurt het de afvoerklep omhoog en slaat hem dicht.",
    "Het bewegende water in de pijp kan niet in één keer stoppen. Het duwt door, opent de andere klep en perst wat water in het luchtvat. Dat perst de lucht samen. Dan stopt het water, stuitert een beetje terug en het gewicht laat de afvoerklep weer opengaan. Een nieuwe slag begint.",
    "De samengeperste lucht duwt de hele tijd water omhoog door de dunne pijp, dus de straal blijft gelijkmatig. De top ervan ligt hoger dan het water in de tank. Probeer een licht gewicht, dan een zwaar, en kijk naar de slagen en de straal. Kies Gesloten om de ram te zien zoals hij er van buiten uitziet."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De pijpen en de klepkast zijn vierkant getekend en door het midden gesneden. De klepgeleider, de goot en de maten van de onderdelen zijn verzonnen. De beweging is uitgerekend uit de valhoogte, de lengte van de pijp en de luchtdruk in het vat. Echt water stopt in een drukgolf veel sneller dan hier getoond. Hier wordt het water in de pijp behandeld als één massieve klomp.",
  values: { " a min": " per min" },
  text: "Montgolfiers hydraulische ram. Kleine val van water, gebruikt om een straal tot grote hoogte te gooien of een toevoer op hoog niveau te leveren. Doordat de rechterklep door een gewicht of een veer open wordt gehouden, ontsnapt de stroom die in de richting van de pijl door de pijp loopt daardoor, tot zijn druk, het gewicht of de weerstand van de veer overwinnend, hem sluit. Als deze klep sluit, overwint het momentum van de stroom de druk op de andere klep, opent die en gooit een hoeveelheid water in de bolvormige luchtkamer, door de uitzettingskracht van de lucht waarin de opwaartse straal uit de spuitmond wordt onderhouden. Als er evenwicht ontstaat, opent de rechterklep en sluit de linkerklep. Zo wordt door de afwisselende werking van de kleppen bij elke slag een hoeveelheid water in de luchtkamer opgevoerd en geeft de elasticiteit van de lucht gelijkmatigheid aan de uitstroom."
});
