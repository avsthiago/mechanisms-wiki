M507.tr(476, {
  title: "Stoomsifonpomp",
  lede: "Twee pijpen steken in het water en komen samen in één pijp die erboven uitsteekt. Een straal stoom blaast door het midden van de samenkomst omhoog en sleurt het water mee. Er zijn geen bewegende delen die slijten of vastlopen.",
  alt: "Een omgekeerde Y van pijp, middendoor opengesneden. Twee poten gaan omlaag in het water en komen samen in één pijp die omhoog loopt. Een dunnere stoompijp komt rechts omlaag, kruist een poot en buigt omhoog naar het midden van de samenkomst.",
  parts: {
    legs: { name: "Zuigpoten", note: "De twee pijpen die omlaag in het water hangen. Het water klimt in beide omhoog en ontmoet elkaar bij de splitsing." },
    neck: { name: "Afvoerpijp", note: "De enkele pijp boven de splitsing. Al het water uit beide poten gaat door deze pijp omhoog weg." },
    steam: { name: "Stoompijp", note: "Brengt stoom van de ketel. Hij buigt omhoog in het midden van de splitsing, met zijn smalle uiteinde recht de afvoerpijp in wijzend." }
  },
  controls: { jet: { label: "Stoom", options: { gentle: "Zacht", full: "Vol" } } },
  speed: false,
  readouts: { q: "Stroom", v: "Opgetild" },
  closed: "Pijpen",
  how: [
    "Stoom komt door de dunne pijp rechts omlaag, loopt binnen in een poot dwars over en buigt bij de splitsing omhoog. Hij schiet uit het smalle uiteinde recht omhoog door de afvoerpijp. Water stijgt in beide poten, ontmoet elkaar bij de splitsing en gaat ook omhoog.",
    "Een snelle straal sleurt het water naast zich mee. De stoom ontmoet het koude water, wordt weer water en geeft zijn duw aan de stroom. Het water dat hij meevoert wordt van onderen aangevuld, dus er stroomt een gestage stroom. De stoompijp zit precies in het midden van de splitsing en wijst dezelfde kant op als het water, dus hij zit niet in de weg.",
    "Probeer een zachte straal, dan een volle. Kijk hoe snel de stippen in de poten klimmen. Kies Gesloten om de pijpen te zien zoals ze van buiten eruitzien."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De voorste helft van de pijpen is weggesneden, zodat je de binnenkant ziet, zoals in de gravure. De bocht van de stoompijp is vereenvoudigd en de maten, de snelheden en de stroomgetallen zijn verzonnen. De stippen laten het water en de stoom zien.",
  values: { " L/min": " L/min", " L": " L" },
  text: "Nog een apparaat dat volgens hetzelfde principe werkt als het voorgaande. Het heet een stoomsifonpomp (patent van Lansdell). A is de straalpijp; B, B zijn twee zuigpijpen, met een gevorkte verbinding met de perspijp, C. De stoomstraalpijp die bij de splitsing binnenkomt vormt geen belemmering voor de opwaartse doorgang van het water, dat in een ononderbroken stroom omhoog beweegt."
});
