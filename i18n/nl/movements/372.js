M507.tr(372, {
  title: "White's dynamometer",
  lede: "Een dynamometer meet hoeveel vermogen een machine nodig heeft om te draaien. Hier gaat het vermogen door vier kegeltandwielen in een hoepel. De trekkracht op de hoepel toont hoe zwaar de machine is aan te drijven, en een hangend gewicht meet haar.",
  alt: "Een horizontale as tussen twee staande steunen. In het midden vormen vier gelijke kegeltandwielen een vierkant: twee op de as en twee erboven en eronder. Een brede hoepel eromheen draagt het bovenste en het onderste tandwiel. Een riem aan de hoepel draagt een stapel gewichten. Rechts heeft een trommel buiten de steun een remband erover met een gewicht aan een eind.",
  parts: {
    shaft: { name: "Aandrijfas", note: "Gedraaid door de kruk. Het linker kegeltandwiel zit eraan vast." },
    output: { name: "Gedreven tandwiel en trommel", note: "Het rechter kegeltandwiel draait los op de as, met een trommel op zijn huls. Het draait de andere kant op dan de as. Kijk naar het rode merkteken op de trommel." },
    hoop: { name: "Hoepel", note: "Een frame dat vrij om het midden van de as kan draaien. Het draagt het bovenste en onderste tandwiel op pennen. Het gewicht houdt hem stil." },
    planets: { name: "Hoepeltandwielen", note: "Het bovenste en onderste kegeltandwiel. Ze draaien om hun pennen en geven de draaiing van het linker tandwiel door aan het rechter." },
    weight: { name: "Riem en gewichten", note: "Een riem om de hoepel gewonden. De gewichten eraan houden de hoepel stil. Hoe meer gewicht nodig is, hoe meer vermogen er doorheen gaat." },
    brake: { name: "Rem", note: "Een band die op de trommel wrijft en door zijn gewicht strak wordt getrokken. Hij staat voor de machine die wordt aangedreven." }
  },
  controls: { load: { label: "Remgewicht", options: { low: "Licht", mid: "Middel", high: "Zwaar" } } },
  readouts: { rpm: "As", w: "Gewicht op hoepel", p: "Vermogen" },
  how: [
    "Draai aan de kruk en de as draait het linker kegeltandwiel. Dat tandwiel draait het bovenste en onderste tandwiel, en die draaien het rechter tandwiel de andere kant op. Het rechter tandwiel drijft de trommel aan, en de rem op de trommel staat voor de machine die wordt getest.",
    "Het bovenste en onderste tandwiel zitten in de hoepel. Hoe zwaarder de machine te draaien is, hoe harder ze de hoepel met de as mee duwen. De riem en gewichten houden hem tegen. Als de hoepel stilstaat, meet het gewicht erop de duw. Bij gelijke tandwielen is de duw op de hoepel twee keer zo groot als de draaikracht die erdoorheen gaat.",
    "Probeer een lichte rem en dan een zware, en kijk hoe de gewichten op de hoepel veranderen. Verander dan de snelheid. Het gewicht blijft gelijk, maar het vermogen gaat omhoog, want vermogen is de duw maal de snelheid."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De kruk, de trommel en rem, de riem en gewichten, de pennen en naaf in de hoepel, de basis, de maten en het aantal tanden zijn verzonnen. Brown's hoepel sluit dichter om de tandwielen; hier is hij iets groter zodat het bovenste en onderste tandwiel erlangs kunnen draaien. Het getal bij Vermogen gebruikt een verzonnen maat voor de hoepel en laat wrijving in de tandwielen weg.",
  values: {},
  keep: ["White's dynamometer"],
  text: "White's dynamometer, om de hoeveelheid vermogen te bepalen die nodig is om een onderdeel van een mechanisme te laten draaien. De twee horizontale kegeltandwielen zijn aangebracht in een hoepelvormig frame, dat vrij draait om het midden van de horizontale as, waarop twee verticale kegeltandwielen zitten die in de horizontale grijpen, het ene vast en het andere los op de as. Stel dat de hoepel stilstaat: de beweging die aan een van de verticale kegeltandwielen wordt gegeven, wordt door de horizontale tandwielen doorgegeven aan het andere verticale; maar als de hoepel vrij is, draait hij mee met het verticale tandwiel dat in beweging is gebracht, en de hoeveelheid vermogen die nodig is om hem stil te houden komt overeen met die welke door het eerste tandwiel wordt overgebracht, en een band aan zijn omtrek geeft dat vermogen aan door het gewicht dat nodig is om hem stil te houden."
});
