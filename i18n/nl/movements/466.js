M507.tr(466, {
  title: "Hydraulische pers",
  lede: "Een kleine handpomp duwt water onder een brede, zware plunjer, een ram genoemd. De ram stijgt en perst een baal tegen de bovenkant van het frame. Een zachte duw op de pomphendel wordt een enorme duw op de baal.",
  alt: "Een pers, middendoor gesneden. Links zit een brede ram in een dikke cilinder vol water en tilt een plaat op die een baal onder een zware bovenbalk samenperst. Rechts staat een handpomp in een tank met water, met een pijp naar de onderkant van de perscilinder.",
  parts: {
    pump: { name: "Pomphendel en plunjer", note: "De hendel beweegt een dunne plunjer op en neer in de pomp. Elke duw omlaag stuurt een beetje water naar de pers." },
    ram: { name: "Ram en plaat", note: "Een brede massieve plunjer met bovenop een plaat. Water duwt eronder omhoog en hij tilt de baal op." },
    valve: { name: "Kleppen", note: "Twee kleine ballen die water maar één kant op laten gaan. Kijk hoe ze om beurten omhoog gaan: de onderste als de plunjer stijgt, die in de pijp als hij daalt." },
    frame: { name: "Cilinders en frame", note: "De perscilinder, de zuilen en de bovenbalk, en de pompcilinder. Ze staan stil en vangen de duw op." },
    bale: { name: "Baal", note: "Doek of katoen dat tussen de plaat en de bovenbalk plat wordt geperst." }
  },
  controls: { rd: { label: "Breedte van de ram", presets: { "24": "Klein", "36": "Zoals getekend", "60": "Groot" } } },
  closed: "Cilinders",
  readouts: { gn: "Geleverde kracht", nk: "Slagen", up: "Ram omhoog" },
  how: [
    "Kijk naar de pomp. Als de plunjer stijgt, gaat de onderste bal omhoog en komt er water uit de tank. Als hij daalt, sluit die bal, gaat de bal in de pijp omhoog en wordt het water door de pijp onder de ram geduwd.",
    "Water kan niet kleiner worden samengeperst en drukt overal even hard op elk stukje oppervlak dat het raakt. De ram heeft veel meer oppervlak dan de plunjer, dus hij krijgt een veel grotere duw. Brown's voorbeeld: een ram die 30 keer breder is dan de plunjer heeft 900 keer zoveel oppervlak en duwt 900 keer harder. De prijs is afstand. De ram stijgt bij elke slag maar een heel klein stukje.",
    "Probeer een kleine ram, dan een grote. Kijk hoeveel harder de grote ram duwt en hoeveel meer slagen hij nodig heeft om even ver te stijgen. Kies Gesloten om de pers te zien zoals hij van buiten eruitziet."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De pers en de pomp zijn middendoor gesneden. Het water is lichtblauw getekend en de bewegende stippen laten zien hoe het stroomt. De geleiding voor de bovenkant van de plunjer is weggelaten. Als de baal helemaal is platgeperst, gaat een kraan op de pijp open en stroomt het water terug in de tank, zodat de ram zakt. Brown laat deze kraan niet zien. Alle maten zijn verzonnen en de duw is alleen uit de oppervlakten berekend, zonder wrijving in de onderdelen.",
  values: { "Letting down": "Zakt", " cm": " cm" },
  text: "Hydraulische pers. Water dat door de pomp door de kleine pijp in de ramcilinder en onder de massieve ram wordt geperst, drukt de ram omhoog. De verkregen kracht staat in verhouding tot de relatieve oppervlakten, of kwadraten van de diameters, van de pompplunjer en de ram. Neem bijvoorbeeld aan dat de pompplunjer één inch in diameter is en de ram dertig inch; de opwaartse druk die de ram krijgt zou dan 900 keer de neerwaartse druk van de plunjer zijn."
});
