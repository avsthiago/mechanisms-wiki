M507.tr(86, {
  title: "Pompwiel met een haak",
  lede: "Een as die de hele tijd draait, drijft een pomp aan die op en neer moet. Eén keer per omwenteling haakt een pal het wiel aan de as vast en tilt hij de pompemmer op. Dan laat hij los, en de emmer valt door zijn eigen gewicht terug.",
  alt: "Een wiel met spaken op een standaard in de vorm van een A, met een touw dat van zijn linkerkant omlaag hangt naar een pompemmer in een ton. Een rode hefboom is aan het wiel gepend. Een arm op de as haakt erin, en een blok onder de balk erboven slaat hem los.",
  parts: {
    cam: { name: "Aandrijfas en nok", note: "De as draait de hele tijd. De arm die erop vastzit, een nok genoemd, komt één keer per omwenteling rond en trekt de pal." },
    wheel: { name: "Wiel", note: "Draait los op de as. Het touw is aan zijn rand vastgebonden, dus als het draait, tilt het de emmer op." },
    catch: { name: "Pal", note: "Een haakvormige hefboom, gepend aan het wiel. Kijk hoe zijn haak de nok pakt en er dan af glipt als zijn staart de stop raakt." },
    stop: { name: "Stop", note: "Een blok dat onder de balk vastzit. Het slaat tegen de staart van de pal, zodat de haak loslaat." },
    rope: { name: "Touw", note: "Vastgebonden aan de rand van het wiel. Het windt op terwijl het wiel wordt rondgesleept en windt af als de emmer valt." },
    pump: { name: "Pompstang en emmer", note: "Schuift op en neer in de pomptoren. Zijn gewicht draait het wiel terug." }
  },
  controls: { stop: { label: "Stop", options: { left: "Verder naar links", drawn: "Zoals getekend", right: "Verder naar rechts" } } },
  readouts: { c: "Pal", b: "Emmer", n: "Slagen" },
  closed: "Pomp",
  how: [
    "De as en de arm erop, de nok, draaien de hele tijd. Het grote wiel zit los op de as, dus het hoeft niet mee te gaan. Als de nok rondkomt, ontmoet hij de haak van de rode pal en sleept hij het wiel mee. Het wiel windt het touw op en tilt de emmer.",
    "Terwijl het wiel draait, zwaait de staart van de pal omhoog naar de stop onder de balk. De stop duwt de staart terug, dus de haak kantelt naar buiten en glipt van het eind van de nok. Nu is het wiel vrij. De zware emmer valt en draait het wiel terug tot de emmer onderaan rust. De nok gaat door en pakt bij zijn volgende omwenteling weer vast.",
    "Probeer de stop verder naar links te zetten, dan verder naar rechts. Kijk hoe hoog de emmer stijgt voordat de pal loslaat. Kies Dicht om de pomp te zien zoals hij er van buiten uitziet."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De pomptoren, de tweede standaard achter het wiel en de vorm van de nok zijn verzonnen. Brown tekent touwen aan beide kanten van het wiel; hier hangt één touw aan de linkerkant van de rand. Een lichte veer, niet getoond, houdt de pal achterover tegen een kleine pen op het wiel. De machine die de as draait, is weggelaten. De keuze van de plaats van de stop is toegevoegd om te laten zien wat die verandert.",
  values: { "Hooked": "Gehaakt", "Free": "Vrij", "Waiting": "Wachtend" },
  text: "Een methode om een heen en weer gaande pomp met een draaiende beweging te bedienen. Een touw, dat de pompstang draagt, zit vast aan het wiel, A, dat los op de as loopt. De as draagt een nok, C, en heeft een ononderbroken draaiende beweging. Bij elke omwenteling grijpt de nok de haakvormige pal, B, die aan het wiel zit, en sleept die rond, samen met het wiel, en tilt het touw op totdat, doordat het uiteinde van de pal tegen de vaste stop erboven slaat, de pal wordt losgelaten, en het wiel door het gewicht van de pompemmer wordt teruggebracht."
});
