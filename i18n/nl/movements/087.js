M507.tr(87, {
  title: "Zelfomkerend tandwielstel",
  lede: "Een as draait een tijdje de ene kant op, en dan weer de andere kant op, steeds opnieuw. Niemand raakt hem aan. De machine zet zijn eigen schakelaar om, met een zware hefboom die omvalt.",
  alt: "Een kegeltandwiel, van voren gezien, drijft twee losse kegeltandwielen aan die tegenover elkaar op een horizontale as zitten. Een schuivende koppeling ertussen wordt bewogen door een vork op een hefboom met een zware bol. Aan het rechtereind van de as draaien kleine kegeltandwielen een wiel met een pen. De pen duwt een hoekhefboom, die een lange stang trekt die aan de bolhefboom zit.",
  parts: {
    drive: { name: "Aandrijvend tandwiel", note: "Het draait altijd dezelfde kant op. Het raakt beide losse tandwielen tegelijk, dus die draaien in tegengestelde richtingen." },
    loose: { name: "Losse tandwielen", note: "Ze staan tegenover elkaar en draaien vrij op de as. De as draait alleen als de koppeling een van beide grijpt." },
    clutch: { name: "Schuivende koppeling", note: "Een huls met tanden aan beide uiteinden. Hij schuift langs een spie op de as, dus hij draait altijd met de as mee. Kijk welk tandwiel hij grijpt." },
    out: { name: "Aangedreven as", note: "Hij draait de kant op die het gegrepen tandwiel draait. Een klein kegeltandwiel aan zijn rechtereind draait het wiel." },
    wheel: { name: "Slagwiel", note: "Wordt door de as gedraaid, dus het draait ook heen en weer. Kijk naar de rode pen op zijn voorkant. Hij duwt de hoekhefboom." },
    lever: { name: "Verzwaarde hefboom", note: "Een zware bol op een arm, met een vork die de koppeling vasthoudt. Een hoekhefboom en een lange stang verbinden hem met het wiel. Zodra hij voorbij de rechtopstaande stand is geduwd, valt hij uit zichzelf om." }
  },
  controls: {},
  readouts: { out: "Aangedreven as", rev: "Omkeringen" },
  how: [
    "Het aandrijvende tandwiel draait de twee losse tandwielen in tegengestelde richtingen. De koppeling ertussen grijpt één tandwiel, en de as draait ermee mee. De as draait ook het wiel rechts.",
    "De rode pen op het wiel komt rond en duwt de hoekhefboom. De lange stang trekt de zware bol omhoog naar de rechtopstaande stand. Net voorbij die stand valt de bol uit zichzelf om, snel. Zijn vork trekt de koppeling dan naar het andere tandwiel. De as draait terug, en het wiel ook. De pen gaat nu bijna helemaal rond, de andere kant op, en duwt de bol weer terug over.",
    "De koppeling blijft staan terwijl de bol wordt opgetild. Hij beweegt pas als de bol valt, dus hij wisselt in één snelle worp. Probeer een lage snelheid en kijk naar de bol. Hij kruipt omhoog en valt dan in één keer."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown tekende schuine koppelingstanden; hier worden vierkante gebruikt. De vork zit los tussen twee pennen op de bolhefboom, dus de koppeling beweegt pas laat in de val; zonder die speling zou de koppeling loslaten terwijl de bol nog werd opgetild. De standaarden, de afmetingen en het aantal tanden zijn verzonnen.",
  values: {},
  text: "Een hulpmiddel voor een zelfomkerende beweging. Het kegeltandwiel tussen de tandwielen, B en C, is de aandrijver. De tandwielen B en C lopen los op de as, dus beweging wordt alleen overgebracht als het ene of het andere in ingrijping is met de koppelingsbus, D, die op een spie op de as schuift en is getoond in ingrijping met C. Het wiel, E, rechts, wordt aangedreven door kegeltandwielen van de as waarop de tandwielen B, C en de koppeling zitten, en staat op het punt de hoekhefboom, G, te raken en daardoor die zo te bewegen dat de drijfstang de verzwaarde hefboom, F, voorbij een loodrechte stand voert, waarna die hefboom plotseling naar links omvalt en de koppeling in ingrijping brengt met B, waardoor de beweging van de as wordt omgekeerd, totdat de pen in het wiel E, die de tegengestelde kant op rondkomt, de verzwaarde hefboom weer voorbij de loodrechte stand brengt en daardoor de beweging opnieuw laat omkeren."
});
