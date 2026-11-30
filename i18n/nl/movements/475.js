M507.tr(475, {
  title: "Lensinjector",
  lede: "Een pomp zonder bewegende delen. Een snelle straal stoom blaast omhoog door een ronde kamer en sleurt water mee. Hij werd gebruikt om het vuile water uit de bodem van een schip te halen.",
  alt: "Een bolle ronde kamer, middendoor opengesneden, met een pijp die vanaf de onderkant omlaag loopt en een pijp die vanaf de bovenkant omhoog loopt. Een stoompijp komt door de zijkant binnen, buigt omhoog en wijst de bovenste pijp in.",
  parts: {
    chamber: { name: "Kamer", note: "De bolle doos in het midden, opengesneden zodat je naar binnen kunt kijken. De straal, het water dat omhoog komt en het water dat weggaat, komen hier allemaal samen." },
    suck: { name: "Zuigpijp", note: "Hangt omlaag in het water dat moet worden weggepompt. Het water klimt erin omhoog omdat de straal erboven de lucht wegneemt." },
    out: { name: "Afvoerpijp", note: "Voert het water weg. De straal duwt het water erdoorheen omhoog." },
    steam: { name: "Stoompijp", note: "Brengt stoom van de ketel. Hij buigt in de kamer omhoog, zodat zijn smalle uiteinde recht de afvoerpijp in wijst." }
  },
  controls: { jet: { label: "Straal van", options: { steam: "Stoom", air: "Samengeperste lucht" } } },
  speed: false,
  readouts: { q: "Stroom", v: "Opgetild" },
  closed: "Pijpen",
  how: [
    "Stoom schiet uit het smalle uiteinde van de gebogen pijp en recht omhoog door de afvoerpijp. In het begin zit de kamer vol lucht. Kijk hoe het water door de zuigpijp omhoog klimt tot het de kamer vult.",
    "Een snelle straal sleurt de lucht of het water naast zich mee. Dus de straal voert de lucht bovenaan weg, en de lucht die op het water buiten drukt, duwt water door de zuigpijp omhoog om haar plaats in te nemen. Dan sleurt de straal het water mee naar buiten en volgt er meer water in een gestage stroom. De stoom ontmoet het koude water en wordt weer water, dus hij verdwijnt in de stroom.",
    "Probeer samengeperste lucht in plaats van stoom. Die tilt het water net zo goed op, maar lucht verandert niet in water. Kijk hoe haar belletjes door de afvoerpijp omhoog rijden. Kies Gesloten om de pijpen te zien zoals ze van buiten eruitzien."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De voorste helft van de pijpen en de kamer is weggesneden, zodat je de binnenkant ziet, zoals in de gravure. De lengte van de pijpen, de snelheden en de stroomgetallen zijn verzonnen. De stippen laten het water, de stoom en de lucht zien. Echt water bij de straal wervelt en mengt zich. Hier stroomt het gewoon langs gladde paden omhoog.",
  values: { " L/min": " L/min", " L": " L" },
  text: "Lensinjector (patent van Brear) om lenswater uit schepen te lozen, of om water onder verschillende omstandigheden omhoog te brengen en te persen. D is een kamer met een zuigpijp, B, en een perspijp, C, en met aan één kant een stoompijp met een mondstuk dat naar de perspijp wijst. Een stoomstraal die door A binnenkomt, verdrijft de lucht uit D en C, veroorzaakt een vacuüm in B, en laat water door B stijgen en door D en C gaan, in een regelmatige en constante stroom. Samengeperste lucht kan als vervanging voor stoom worden gebruikt."
});
