M507.tr(89, {
  title: "Excentriek",
  lede: "Een ronde schijf zit vast op een as, maar niet in het midden. Dit heet een excentriek. Als de as draait, wobbelt de schijf rond en duwt hij een stang heen en weer. Stoommachines gebruikten dit om hun kleppen te openen en te sluiten.",
  alt: "Een ronde schijf op een as, uit het midden geplaatst, draait in een ring die in twee helften om hem is geklemd en aan elkaar is gebout. Een stang die aan de ring is geboud loopt naar rechts, naar een klein blok dat tussen twee rails schuift.",
  parts: {
    disc: { name: "Excentrische schijf", note: "Een ronde schijf, vast op de as maar buiten zijn midden. De rode pen markeert het midden van de schijf. Kijk hoe hij om de as cirkelt." },
    strap: { name: "Ring", note: "Een ring in twee helften, aan elkaar gebout om de schijf. De schijf draait erin, dus de ring verschuift en kantelt alleen." },
    rod: { name: "Excentriekstang", note: "Aan de ring gebout, dus de twee bewegen als één stuk. Hij kantelt een beetje als de schijf rondgaat." },
    valve: { name: "Geleider en klepstang", note: "Een blok dat tussen twee vaste rails schuift, met een rechte stang aan de verre kant. In een machine zou deze stang de klep bedienen." }
  },
  controls: { e: { label: "Uitwijking van de schijf", options: { "18": "Klein", "28": "Gemiddeld", "37.5": "Zoals getekend" } } },
  readouts: { x: "Slag van de stang", a: "Kanteling van de stang" },
  how: [
    "De as draait, en de schijf draait mee. De schijf zit niet in het midden van de as, dus zijn middelpunt zwaait rond in een kleine cirkel. Kijk naar de rode pen.",
    "De ring past om de schijf als een losse kraag. Hij kan niet draaien, omdat de stang hem vasthoudt, dus hij volgt gewoon het middelpunt van de schijf. Als de pen rechts is, wordt de stang naar buiten geduwd. Als hij links is, wordt de stang teruggetrokken. Het werkt als een kruk, maar de as kan er recht doorheen.",
    "De stang gaat twee keer zo ver heen en weer als het middelpunt van de schijf van de as af zit. Probeer Klein, dan Zoals getekend, en kijk hoe de slag en de kanteling groter worden."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De rails en het schuivende blok aan het eind van de stang, het lager achter de as, de voet en de afmetingen zijn verzonnen. Brown's stang loopt van de rand van de tekening af. De kleinere uitwijkingen zijn ter vergelijking toegevoegd.",
  values: {},
  text: "Een excentriek, gewoonlijk gebruikt op de krukas om de heen en weer gaande rechtlijnige beweging over te brengen op de kleppen van stoommachines, en soms gebruikt voor het pompen."
});
