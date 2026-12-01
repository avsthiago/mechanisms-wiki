M507.tr(61, {
  title: "Twee snelheden met een differentieel tandwielstel",
  lede: "Eén riem van een trommel kan een as op twee snelheden laten draaien. Op de ene schijf draait de as even snel als de trommel. Op de volgende laten tandwielen, verborgen in de schijf, hem twee keer zo snel draaien.",
  alt: "Een brede trommel bovenaan drijft een riem aan naar drie schijven op een lagere as. Een stuk van de rand van de rechterschijf is weggesneden, zodat je drie kegeltandwielen erin ziet. Een band met een hangend gewicht klemt om een kleine trommel ernaast. Een vork houdt de riem vast.",
  parts: {
    drive: { name: "Trommel", note: "Een brede trommel op de bovenste as, aangedreven door een machine. Hij is breed genoeg voor de riem in elke stand." },
    shaft: { name: "As en middelste schijf", note: "De middelste schijf zit vast op de as. Dat geldt ook voor een tandwiel met schuine tanden, een kegeltandwiel, op het eind van de naaf." },
    carrier: { name: "Rechterschijf", note: "Hij draait vrij om de as. Binnenin draait een klein kegeltandwiel op een pen die opzij steekt. Kijk hoe het kleine tandwiel tussen de twee grote rolt." },
    held: { name: "Vastgehouden tandwiel", note: "Een tweede groot kegeltandwiel dat vrij om de as draait, tegenover het eerste. De kleine trommel ernaast hoort erbij. De rem houdt het stil." },
    brake: { name: "Remband en gewicht", note: "Een band over de kleine trommel, achteraan vastgebonden. Het gewicht trekt hem strak. Hij houdt het tandwiel alleen vast door te wrijven, dus het tandwiel kan slippen." },
    belt: { name: "Riem, vork en losse schijf", note: "De vork schuift de riem van de ene schijf naar de andere. De losse schijf zit niet vast op de as. Met de riem erop draait hij alleen." }
  },
  controls: { band: { label: "Riem op", options: { loose: "Los", mid: "Midden", right: "Rechts" } } },
  closed: "Schijf",
  readouts: { d: "Trommel", s: "As" },
  how: [
    "De riem loopt van de trommel naar een van de drie schijven. De vork schuift hem opzij terwijl de trommel blijft draaien. Op de middelste schijf draait de as even snel als de trommel, omdat die schijf erop vastzit.",
    "De rechterschijf draagt een klein kegeltandwiel op een pen. Het zit tussen twee grote kegeltandwielen. Het ene zit vast op de as. Het andere wordt door een rem stilgehouden. Als de schijf draait, wordt het kleine tandwiel meegenomen en rolt het over het vastgehouden tandwiel, dus het draait rond. Door het meenemen draait het tandwiel van de as één keer rond. Het draaien voegt een tweede omwenteling toe. Zo draait de as twee keer rond voor elke omwenteling van de schijf.",
    "De rem houdt alleen vast door te wrijven. Als de as plotseling sneller moet gaan, wordt het vastgehouden tandwiel hard geduwd en schuift het een stukje door, om daarna weer te stoppen. Zo blijven de tandwielen gespaard voor een ruk. Probeer Midden, dan Rechts en zie de snelheid van de as verdubbelen terwijl het vastgehouden tandwiel een kleine sprong maakt. Kies Dicht om de schijf te zien zoals hij er van buiten uitziet."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening en beschrijving. Zijn stippellijnen laten de tandwielen zien die in de schijven verborgen zitten. Hier is een stuk van de rand van de rechterschijf weggesneden, onder de riem, zodat je ze kunt zien. De afmetingen, het aantal tanden, het frame en de vork zijn verzonnen. Brown tekent de riem op de losse schijf. Hoe hard de rem knijpt en hoe zwaar de as is, is ook verzonnen.",
  values: {},
  text: "Voor het overbrengen van twee snelheden, waarvan één een differentiële beweging. De band is getoond op een losse schijf van de onderste as. De middelste schijf zit vast op de genoemde as en heeft een klein kegeltandwiel vastgemaakt aan haar naaf. De schijf rechts, die, net als die links, los op de as zit, draagt dwars een ander kegeltandwiel. Een derde kegeltandwiel, los op de as, wordt vastgehouden door een wrijvingsband die aan het uiteinde belast is met een gewicht. Als de band naar de middelste schijf wordt verplaatst, is de uitkomst een eenvoudige beweging, maar als hij naar de rechterschijf wordt verplaatst, krijgt de as een dubbele snelheid. De wrijvingsband, of rem, op het derde kegeltandwiel dient om het bij een plotselinge snelheidsverandering een beetje te laten slippen."
});
