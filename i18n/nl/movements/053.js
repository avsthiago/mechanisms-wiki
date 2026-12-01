M507.tr(53, {
  title: "Omkeermechanisme met dubbele koppeling",
  lede: "Eén as draait altijd dezelfde kant op. Een schuivende koppeling laat hem een tweede as vooruit of achteruit aandrijven, of helemaal niet.",
  alt: "Een kegeltandwiel op een verticale as grijpt in twee kegeltandwielen die tegenover elkaar op een horizontale as staan. Een koppelingshuls ertussen schuift naar links of rechts, bewogen door een hefboom met een knik, een hoekhefboom genoemd.",
  parts: {
    drive: { name: "Aandrijvend tandwiel", note: "Op de aandrijfas, die rechtop staat. Het draait altijd dezelfde kant op." },
    loose: { name: "Losse tandwielen", note: "Twee tandwielen die tegenover elkaar staan en in tegengestelde richting draaien. Ze zitten niet vast aan de as waarop ze zitten." },
    clutch: { name: "Dubbele koppeling", note: "Een huls met tanden aan beide uiteinden. Ze kan langs de as schuiven, maar draait altijd met hem mee." },
    out: { name: "Aangedreven as", note: "De as die wordt aangedreven. Kijk naar de schijf op zijn uiteinde om te zien welke kant hij op draait." },
    lever: { name: "Schakelhefboom", note: "Duwt de koppeling naar links of naar rechts." }
  },
  controls: { clutch: { label: "Stand van de koppeling", options: { left: "Linker tandwiel", mid: "Vrij", right: "Rechter tandwiel" } } },
  readouts: { in: "Aandrijfas", out: "Aangedreven as", st: "Koppeling" },
  how: [
    "Het aandrijvende tandwiel raakt beide zijwielen tegelijk, één links en één rechts van zich. Daardoor draaien ze in tegengestelde richting. Maar ze zitten los op hun as, dus de as zelf draait nog niet.",
    "De koppeling is het enige deel dat aan de as vastzit. Schuif haar naar links en haar tanden grijpen het linker wiel, dus de as draait met dat wiel mee. Schuif haar naar rechts en ze grijpt het andere wiel, dus de as draait de andere kant op. In het midden grijpt ze geen van beide, en de as vertraagt en stopt.",
    "Kijk goed als je van kant wisselt. De koppeling wacht tot de openingen op één lijn liggen met haar tanden, en valt dan naar binnen."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown tekende schuine koppelingstanden; hier zijn vierkante gebruikt zodat beide kanten op dezelfde manier grijpen. Het aantal tanden van de wielen, de maten en het onderstel voor de hefboom zijn verzonnen.",
  values: { "Left gear": "Linker tandwiel", "Right gear": "Rechter tandwiel", "Neutral": "Vrij", "Engaging": "Grijpt in", "Waiting": "Wacht" },
  text: "De verticale as wordt gemaakt om de horizontale aan te drijven in elke gewenste richting, door middel van de dubbele koppeling en kegeltandwielen. De tandwielen op de horizontale as zitten los en worden in tegengestelde richting aangedreven door het derde tandwiel; de dubbele koppeling schuift op een spie of veer die op de horizontale as vastzit, en die as wordt naar rechts of naar links gedraaid, naargelang de kant waarop de koppeling ingrijpt."
});
