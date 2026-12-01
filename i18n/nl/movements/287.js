M507.tr(287, {
  title: "Regulateur met veren",
  lede: "Twee ballen zitten vast aan het midden van twee gebogen stalen veren die met een spil meedraaien. Als de snelheid stijgt, trekken de ballen de veren verder naar buiten. De veren worden van begin tot eind korter, dus ze tillen een huls op die de stoomklep van de machine kan bedienen.",
  alt: "Een verticale spil met een kraag bovenaan en een schuivende huls onderaan. Twee platte veren buigen naar buiten tussen de kraag en de huls, als de zijkanten van een ton. Op het midden van elke veer zit een platgedrukte bal. Een ring in een groef op de huls bedient een hefboom op een paal.",
  parts: {
    drive: { name: "Spil en bovenste kraag", note: "De machine laat de spil draaien. De bovenste kraag zit eraan vast en houdt de bovenste uiteinden van de veren vast." },
    springs: { name: "Veren", note: "Platte stalen stroken die naar buiten gebogen zijn. Ze buigen verder als de ballen trekken en veren terug als de trek afneemt." },
    balls: { name: "Ballen", note: "Vast aan het midden van elke veer. Kijk hoe ze naar buiten en omhoog zwaaien als de snelheid stijgt." },
    sleeve: { name: "Schuivende huls", note: "Ze schuift langs de spil op en neer en houdt de onderste uiteinden van de veren vast. Ze draait met ze mee." },
    lever: { name: "Ring en hefboom", note: "De ring zit in de groef van de huls en draait niet mee. Hij beweegt de hefboom, die naar de stoomklep zou gaan." }
  },
  controls: { k: { label: "Veren", options: { soft: "Zacht", mid: "Middel", stiff: "Stijf" } } },
  speed: { label: "Machinesnelheid", unit: " tpm" },
  readouts: { out: "Ballen naar buiten", lift: "Huls omhoog" },
  how: [
    "De machine laat de spil draaien. De veren en ballen draaien mee. Dingen die ronddraaien willen naar buiten vliegen, dus de ballen trekken het midden van elke veer van de spil af.",
    "Een veer kan niet langer worden. Dus als zijn midden verder naar buiten buigt, moeten zijn twee uiteinden dichter bij elkaar komen. Het bovenste uiteinde zit vast, dus de huls onderaan wordt omhoog getrokken. Als de machine vertraagt, worden de veren weer recht en duwen ze de huls terug omlaag. De ring en hefboom geven deze op-en-neerbeweging door aan de stoomklep.",
    "Beweeg de snelheidsschuif op en neer en kijk naar de ballen en de huls. Probeer dan zachte veren. Die laten de ballen bij een lagere snelheid naar buiten vliegen. Stijve veren houden ze naar binnen tot de machine sneller draait."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown toont twee veren, dus er zijn er hier ook twee. De vloer, het lager, de ring, de hefboom en zijn paal zijn verzonnen. Elke veer is getekend als een halve golf waarvan de lengte nooit verandert. Zijn stijfheid is berekend alsof hij alleen buigt, wat dichtbij genoeg is bij kleine veranderingen in zijn buiging. De gewichten van de ballen en de huls, de sterkte van de veren en de wrijving die de beweging kalmeert zijn gekozen om er goed uit te zien. Aanslagen houden de veren ervan af recht te worden of te ver te buigen.",
  values: { " mm": " mm" },
  text: "Pickering's regulateur. De ballen zijn bevestigd aan veren, waarvan het bovenste uiteinde vastzit aan een kraag die op de spil is vastgezet en het onderste uiteinde aan een kraag op de schuivende huls. De veren geven in de juiste mate mee aan de middelpuntvliedende kracht van de ballen en tillen de huls op; en als de middelpuntvliedende kracht afneemt, trekken ze de ballen naar de spil en drukken ze de huls omlaag."
});
