M507.tr(477, {
  title: "Membraanstoomafscheider",
  lede: "Stoom in een verwarmingspijp verandert langzaam in water en dat water moet eruit. Deze doos laat het water eruit maar houdt de stoom binnen. Een afgesloten klep vol vloeistof zet uit als stoom hem bereikt en krimpt als water hem bereikt.",
  alt: "Een ronde doos, middendoor opengesneden, met een pijp die bovenaan binnenkomt en een pijp die onderaan weggaat. Binnenin hangt een holle klep met een lange steel in de bovenste pijp. Zijn brede bodem is een dun gewelfd vlies dat op een balk over de uitlaat rust.",
  parts: {
    box: { name: "Doos", note: "Het water en de stoom komen binnen door de bovenste pijp en gaan weg door de pijp onderaan. De ring onder de bovenste pijp is de zitting waartegen de klep sluit." },
    valve: { name: "Holle klep", note: "Dicht gesoldeerd en gevuld met vloeistof. Zijn lange steel reikt omhoog in de bovenste pijp, waar hij voelt of er stoom of water is." },
    skin: { name: "Buigzame bodem", note: "Een dun vlies dat de onderkant van de klep sluit en op de balk over de uitlaat rust. Kijk hoe het naar beneden buigt als de vloeistof warm wordt en de klep optilt." },
    bar: { name: "Balk", note: "Een brug over de opening van de uitlaatpijp. De klep staat erop en het water loopt eromheen weg." }
  },
  controls: { cond: { label: "Water gevormd in de pijpen", options: { little: "Een beetje", lots: "Veel" } } },
  speed: false,
  readouts: { g: "Klep", t: "Vloeistof" },
  closed: "Doos",
  how: [
    "Stoom komt bovenaan binnen. Zolang stoom de doos vult, wordt de klep tegen de ring geduwd en kan er niets weg. Water dat binnenkomt verzamelt zich in de bovenste pijp, rond de steel van de klep. Kijk hoe het stijgt.",
    "De vloeistof die in de klep zit, zet uit als ze heet is en krimpt als ze afkoelt. Heet buigt ze de dunne bodem omlaag op de balk en tilt ze de klep dicht. Water is koeler dan stoom, dus als er water rond de steel ophoopt, krimpt de vloeistof. De klep zakt en het water loopt erlangs en onderaan weg. Als er weer stoom volgt, warmt de klep op en sluit hij opnieuw.",
    "Probeer een beetje water, dan veel. Kijk hoe vaak de klep opengaat. Kies Gesloten om de afscheider te zien zoals hij van buiten eruitziet."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De voorste helft is weggesneden, zodat je de binnenkant ziet, zoals in de gravure. De uitzetting van het onderste vlies en de beweging van de klep zijn veel groter dan bij een echte afscheider, zodat je ze kunt zien. De temperaturen, de tijden en de maten zijn verzonnen. De stippen laten de stoom en het water zien.",
  values: { " mm": " mm", " °C": " °C" },
  text: "Stoomafscheider om stoom binnen te houden, maar water uit stoomspiralen en radiatoren te laten ontsnappen (patent van Hoard & Wiggin). Hij bestaat uit een doos, bij A verbonden met het uiteinde van de spiraal of de afvoerpijp, met een uitlaat bij B, en voorzien van een holle klep, D, waarvan de bodem uit een buigzaam membraan bestaat. De klep is gevuld met vloeistof en hermetisch gesloten, en zijn membraan rust op een brug over de uitlaatpijp. De aanwezigheid van stoom in de buitenste doos verhit het water in de klep zo, dat het membraan uitzet en de klep omhoog tegen de zitting, a, a, tilt. Condenswater dat zich ophoopt verlaagt de temperatuur van de klep; en als de vloeistof in de klep krimpt, laat het membraan de klep zakken en het water ontsnappen."
});
