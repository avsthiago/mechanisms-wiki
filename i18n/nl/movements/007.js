M507.tr(7, {
  title: "Inschakelen, uitschakelen en omkeren",
  lede: "Eén riem kan een staande as de ene kant op laten draaien, de andere kant op, of helemaal niet. Je schuift de riem alleen opzij naar een andere katrol. De machine erboven hoeft nooit te stoppen of van richting te veranderen.",
  alt: "Een brede katrol bovenaan drijft een riem aan die omlaag loopt naar drie smalle katrollen op een liggende as. Een dunne as loopt binnen in een holle as. Twee kegeltandwielen erop kijken naar elkaar en grijpen allebei in een derde kegeltandwiel op een staande as. Een vork houdt de riem vast.",
  parts: {
    drive: { name: "Aandrijfkatrol", note: "Een brede katrol op de bovenste as, gedraaid door een machine. Ze draait altijd dezelfde kant op. Ze is breed genoeg voor de riem in elke stand." },
    hollow: { name: "Holle as", note: "Een buis met de linkerkatrol aan het ene uiteinde en het rechter kegeltandwiel aan het andere. De donkere streep laat zien dat hij draait." },
    out: { name: "Staande as", note: "Gedraaid door het bovenste kegeltandwiel, dat tussen de twee onderste wielen zit. Kijk naar de rode wijzer om te zien welke kant hij op draait." },
    belt: { name: "Riem en vork", note: "De riem brengt het draaien omlaag naar een van de drie smalle katrollen. De vork schuift hem opzij van de ene katrol naar de volgende." },
    loose: { name: "Losse katrol", note: "De middelste katrol. Ze zit niet vast aan haar as. Ligt de riem erop, dan draait ze gewoon alleen." },
    inner: { name: "Binnenste as", note: "Loopt binnen in de buis en steekt aan beide uiteinden uit. De rechterkatrol zit vast aan het ene uiteinde en het linker kegeltandwiel aan het andere." }
  },
  controls: { belt: { label: "Stand van de riem", options: { fwd: "Vooruit", loose: "Los", rev: "Achteruit" } } },
  readouts: { b: "Hol", a: "Binnen", c: "Staand" },
  how: [
    "Drie smalle katrollen zitten naast elkaar onder de riem. Alleen de katrol onder de riem wordt rondgetrokken. De vork schuift de riem van de ene katrol naar de volgende, terwijl de bovenste katrol steeds dezelfde kant op draait.",
    "De linkerkatrol zit vast aan een holle buis, die een kegeltandwiel draagt. De rechterkatrol zit vast aan een dunne as die binnen in de buis loopt en aan het verre uiteinde een tweede kegeltandwiel draagt. Deze twee wielen kijken naar elkaar aan weerszijden van het bovenste wiel. Het ene laat de staande as dus de ene kant op draaien, en het andere de andere kant.",
    "De middelste katrol is los, dus ze draait alleen en niets anders beweegt. Probeer vooruit, dan los, dan achteruit, en kijk naar de rode wijzer. Een minteken betekent dat een as de andere kant op draait dan de riem. De binnenste en de holle as draaien altijd tegengesteld."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening en beschrijving. De groottes, de tandenaantallen en het frame zijn verzonnen. Brown laat niet zien hoe de riem wordt verschoven, dus de schuivende vork is toegevoegd. Hij zegt niet waarop de middelste katrol draait; hier zit ze los op de holle as.",
  text: "Een manier om de staande as links in te schakelen, uit te schakelen en om te keren. De riem is getoond op de middelste van de drie katrollen op de onderste assen, a, b, welke katrol los zit, en bijgevolg wordt er geen beweging op die assen overgebracht. Wanneer de riem wordt verschoven naar de linkerkatrol, die vast zit op de holle as, b, die het kegeltandwiel, B, draagt, wordt beweging in de ene richting op de staande as overgebracht; en wanneer hij wordt verschoven naar de rechterkatrol, wordt de beweging overgebracht door het tandwiel, A, vast op de as, a, die binnen b loopt, en wordt de richting van de staande as omgekeerd."
});
