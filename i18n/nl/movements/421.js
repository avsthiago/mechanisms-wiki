M507.tr(421, {
  title: "Tronkmachine",
  lede: "Een scheepsmachine die in een lage ruimte past. Een brede buis, de tronk, zit vast aan de zuiger en schuift door de bovenkant van de cilinder naar buiten. De drijfstang naar de kruk loopt in de tronk naar beneden en zit rechtstreeks aan de zuiger vast. Een lange zuigerstang is dus niet nodig.",
  alt: "Een stoomcilinder die in het midden is opengesneden. Een zuiger draagt een brede buis die boven uit de cilinder steekt. Een stang loopt van een pen op de zuiger, binnen in de buis omhoog, naar een kruk erboven.",
  parts: {
    cyl: { name: "Cilinder", note: "Aan de voorkant open gesneden, zodat je erin kunt kijken. De tronk schuift door een strakke ring in de bovenkant, de pakkingbus, die de stoom binnenhoudt." },
    piston: { name: "Zuiger en tronk", note: "De zuiger en de brede buis erop zijn één stuk. Ze schuiven samen op en neer." },
    rod: { name: "Drijfstang", note: "Onderin de tronk aan de zuiger vastgemaakt. Hij helt in de tronk heen en weer terwijl de kruk draait." },
    crank: { name: "Kruk en as", note: "Een arm op de draaiende as erboven. Hij maakt van de duw van de zuiger omhoog en omlaag een draaiing." },
    pin: { name: "Krukpen", note: "Hier zit de stang aan de kruk vast. Kijk hoe hij een cirkel draait." }
  },
  controls: { tw: { label: "Breedte van de tronk", presets: { 30: "Smal", 35: "Zoals getekend", 46: "Breed" } } },
  readouts: { st: "Stoom op", ar: "Oppervlak boven" },
  closed: "Cilinder",
  how: [
    "Kijk naar de zuiger. Hij schuift op en neer en de tronk schuift met hem mee door de bovenkant van de cilinder. De stang in de tronk helt naar de ene kant, dan naar de andere, en draait de kruk erboven.",
    "De stoom duwt om de beurt op beide kanten van de zuiger. Onderaan duwt hij op de hele zuiger. Bovenaan bedekt de tronk het midden, dus duwt de stoom alleen op de ring eromheen. Om dit gelijk te trekken gaat verse, sterke stoom eerst naar boven. Daarna stroomt hij naar de grotere ruimte eronder, waar hij zich uitspreidt en weer duwt.",
    "Probeer een smalle tronk, dan een brede. Kijk hoeveel van de bovenkant van de zuiger overblijft voor de stoom. Kies Gesloten om de machine te zien zoals hij er van buiten uitziet."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De voorste helft van de cilinder, de zuiger en de tronk is weggesneden, zodat je de binnenkant ziet. De voet, de paal die de krukas draagt, de vorm van de kruk en alle maten zijn verzonnen. De stoompijpen en kleppen zijn weggelaten. De blauwe stippen laten de stoom zien. Donkere stippen zijn verse stoom die duwt, lichte stippen zijn gebruikte stoom die wegstroomt.",
  values: { "Top": "Boven", "Bottom": "Onder" },
  text: "Tronkmachine voor scheepsgebruik. Aan de zuiger zit een tronk vast, aan het onderste uiteinde waarvan de drijfstang rechtstreeks met de zuiger is verbonden. De tronk werkt door een pakkingbus in de cilinderkop. Het werkzame oppervlak van de bovenkant van de zuiger wordt door de tronk sterk verkleind. Om de kracht aan beide kanten van de zuiger gelijk te maken, is eerst stoom van hoge druk aan de bovenkant gebruikt, die daarna is afgevoerd en door uitzetting is benut in het deel van de cilinder eronder."
});
