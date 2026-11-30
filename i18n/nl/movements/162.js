M507.tr(162, {
  title: "Regulateur voor een waterrad",
  lede: "Twee ballen draaien rond op een opstaande spil. Als het wiel te snel gaat, zwaaien ze naar buiten en tilt een tandwieloverbrenging een schuif op zodat er minder water binnenkomt. Als het te langzaam gaat, wordt de schuif omlaag gebracht zodat er meer water binnenkomt.",
  alt: "Een opstaande spil met bovenaan een ring heeft twee armen die in een ruit scharnieren. Aan elke kant hangt een ronde bal. Onder de ballen schuift een huls over de spil. Een waterpas liggende as met kegeltandwielen drijft de spil van links aan. Twee losse kegeltandwielen staan lager tegenover elkaar, met een waterpas liggende as ertussen die naar een kleine schuif in een frame loopt.",
  parts: {
    drive: { name: "Spil en bovenste tandwielen", note: "De machine draait de aandrijfas. Twee kegeltandwielen geven de draaiing door aan de opstaande spil." },
    balls: { name: "Ballen en armen", note: "De ballen zwaaien naar buiten als de spil sneller draait. Hun armen scharnieren, dus de huls gaat omhoog als ze stijgen." },
    pin: { name: "Huls en pen", note: "De huls schuift over de spil en draait mee. Kijk naar de pen. Hij stijgt en daalt met de ballen." },
    loose: { name: "Losse tandwielen", note: "Twee tandwielen zitten los op de spil. Elk heeft een kleine stift. Ze blijven stilstaan tot de pen een stift duwt." },
    gate: { name: "Onderste as en schuif", note: "De losse tandwielen laten deze as de ene of de andere kant op draaien. Een schroef en een wiel vertragen hem, en een touw tilt of verlaagt de schuif." }
  },
  controls: { load: { label: "Gewicht op de huls", options: { light: "Licht", drawn: "Zoals getekend", heavy: "Zwaar" } } },
  readouts: { ang: "Hoek van de ballen", gate: "Schuif omhoog" },
  speed: { label: "Snelheid van de machine", unit: " tpm" },
  how: [
    "De machine draait de aandrijfas. Twee kegeltandwielen geven de draaiing omlaag door aan de opstaande spil. De spil draagt twee ballen aan scharnierende armen, en de ballen zwaaien naar buiten als hij draait.",
    "Als de machine sneller gaat, zwaaien de ballen naar buiten en trekken de huls omhoog. De rode pen op de huls pakt dan een stift op het bovenste losse tandwiel. Dat tandwiel draait met de spil mee en drijft de onderste as aan, die de schuif optilt. Als de machine langzamer gaat, zakt de pen en pakt hij het onderste tandwiel. Dat draait de as de andere kant op, en de schuif gaat omlaag. Daartussen raakt de pen geen van de stiften en blijft de schuif stilstaan.",
    "Schuif de snelheidsregelaar van langzaam naar snel en kijk naar de pen en de schuif. Probeer dan een zware huls. De ballen hebben een hogere snelheid nodig voordat ze stijgen."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Het onderstel, de muur, de schuif met zijn geleiders en touw, en de schroef en het wiel die de schuif vertragen zijn verzonnen. De pen is met de huls verbonden door een stang die in de spil verborgen zit. De ballen stijgen en dalen volgens een eenvoudige regel met veer en gewicht, niet door een echte machine. De snelheid van de machine wordt door de regelaar bepaald, dus de schuif vertraagt de machine niet zoals in het echt. Aan het einde van zijn baan slipt het touw op de trommel.",
  values: {},
  text: "Regulateur voor een waterrad die op hetzelfde principe werkt als 161, maar met andere middelen. De regulateur wordt aangedreven door de bovenste horizontale as en kegeltandwielen, en de onderste tandwielen regelen het stijgen en dalen van de schuif of sluis waar het water overheen of doorheen naar het wiel stroomt. De werking is als volgt: De twee kegeltandwielen aan het onderste deel van de middelste spil, die van stiften zijn voorzien, zitten los op de genoemde spil en blijven stilstaan zolang de regulateur een goede snelheid heeft; maar zodra de snelheid toeneemt, trekken de ballen, die verder naar buiten vliegen, de pen omhoog die vastzit aan een losse huls die op en neer over de spil schuift, en deze pen, die in aanraking komt met de stift op het bovenste kegeltandwiel, zorgt ervoor dat dat tandwiel met de spil meedraait en de onderste horizontale as zo in beweging brengt dat hij de schuif of sluis optilt en zo de hoeveelheid water naar het wiel vermindert. Als daarentegen de snelheid van de regulateur onder de vereiste snelheid daalt, valt de pen en geeft hij beweging aan het onderste kegeltandwiel, dat de horizontale as in de tegenovergestelde richting aandrijft en een tegengesteld effect teweegbrengt."
});
