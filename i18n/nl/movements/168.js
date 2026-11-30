M507.tr(168, {
  title: "Kruk met gleuf en drijfstang",
  lede: "Een lange staaf, de drijfstang, verbindt een duw-en-trekstang met een kruk die een gleuf heeft. De pen op de staaf glijdt in en uit langs de gleuf als de kruk draait. De pen gaat dus niet in een cirkel maar in een ovaal, en de kruk krijgt een langere hefboom precies als de duw het best is.",
  alt: "Een kruk met een lange gleuf op een as links. Een lange platte staaf, de drijfstang, loopt van een pen in die gleuf naar rechts. Halverwege zit een korte kruk op een eigen as aan de staaf vast. Het rechteruiteinde van de staaf zit vast aan een opstaande stang die op en neer schuift tussen twee geleiders. Een dunne ovale lijn laat de baan van de pen in de gleuf zien.",
  parts: {
    crank: { name: "Kruk met gleuf", note: "Een kruk op de aandrijfas met een lange gleuf erin gesneden. Hij draait een keer voor elke omwenteling van de korte kruk." },
    pin: { name: "Pen in de gleuf", note: "De pen aan het linkeruiteinde van de drijfstang. Hij glijdt langs de gleuf als de kruk draait. Kijk hoe hij een ovaal tekent." },
    pitman: { name: "Drijfstang", note: "Een lange platte staaf. Het ene uiteinde houdt de pen in de gleuf vast. Het andere uiteinde zit vast aan de opstaande stang. De korte kruk zit er tussenin aan vast." },
    crank2: { name: "Korte kruk", note: "Een kruk met een vaste lengte op een eigen as. Hij leidt het midden van de drijfstang rond een cirkel. Daardoor gaat de pen in een ovaal." },
    rod: { name: "Opstaande stang", note: "De stang die duwt en trekt. Hij schuift op en neer tussen twee geleiders en zit vast aan het rechteruiteinde van de drijfstang." }
  },
  controls: { r: { label: "Lengte van de korte kruk", presets: { 35: "Kort", 50: "Zoals getekend", 55: "Lang" } } },
  readouts: { d: "Pen vanaf de as", w: "Kruk met gleuf", x: "Stang" },
  how: [
    "De korte kruk draait met een gelijkmatige snelheid. Hij draagt het midden van de drijfstang rond een cirkel. Het rechteruiteinde van de drijfstang wordt vastgehouden door de stang, die alleen op en neer kan schuiven. Die twee verbindingen bepalen waar het linkeruiteinde heen gaat.",
    "Het linkeruiteinde draagt een pen, en de pen zit in de gleuf van de grote kruk. De grote kruk moet de pen dus rond volgen. De pen blijft niet op een afstand van de as. Hij glijdt langs de gleuf, aan de ene kant dichtbij en aan de andere kant ver weg. Zijn baan is een ovaal, getekend als de dunne lijn.",
    "Een langere korte kruk maakt een dikkere ovaal, en de pen glijdt verder in de gleuf. Probeer kort, dan lang en kijk hoe de eerste waarde en de ovaal veranderen."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown laat geen frame, geen geleiders en geen afmetingen zien. De achterplaat, de lagers, de opstaande stang en zijn twee geleiders zijn verzonnen. De drijfstang is als rechte staaf getekend, en de assen en verbindingen staan zo dat de krukken elkaar nooit raken. De korte kruk zit achter de drijfstang, en de drijfstang gaat voor de aandrijfas langs. De kortere en langere korte krukken zijn toegevoegd om te vergelijken.",
  values: { " rpm": " tpm" },
  text: "De kruk met gleuf links in de figuur zit op de hoofdas van een machine, en de drijfstang die hem met de heen-en-weergaande drijfkracht verbindt heeft een pen die in de gleuf van de kruk werkt. Tussen de eerste kruk en de drijfkracht zit een as met een tweede kruk met een vaste straal, verbonden met dezelfde drijfstang. Terwijl de eerste kruk een cirkelvormige baan beschrijft, wordt de pen aan het uiteinde van de drijfstang gedwongen een elliptische baan te beschrijven, waardoor de hefboomwerking van de hoofdkruk toeneemt op die punten die het gunstigst zijn voor de overbrenging van kracht."
});
