M507.tr(301, {
  title: "Echappement met twee wielen, zijaanzicht",
  lede: "Twee tandwielen staan naast elkaar op één as. Je ziet ze hier van opzij. Een gewicht probeert ze te laten draaien. Een halve schijf wipt heen en weer tussen de wielen en laat steeds één tand door, eerst van het ene wiel en dan van het andere.",
  alt: "Twee dunne wielen, van opzij gezien, als twee rechtopstaande stroken met een tussenruimte. Boven zijn ze verbonden door een as. Onderaan, tussen de twee stroken, zit een halve schijf met de ronde kant omlaag en de rechte rand omhoog. Door het midden loopt een dunne as, van voren gezien als een klein cirkeltje.",
  parts: {
    front: { name: "Rechterwiel", note: "Een van de twee echappementswielen, van opzij gezien. Een gewicht, dat je niet ziet, probeert beide wielen te laten draaien. De laagste tanden komen naar jou toe. Kijk naar de rode tand." },
    back: { name: "Linkerwiel", note: "Het tweede echappementswiel, vast op dezelfde as. De tanden zitten precies halverwege de tanden van het rechterwiel." },
    pallet: { name: "Halve schijf", note: "Een halve schijf, vast op de as van de onrust, tussen de twee wielen. De platte kant houdt de tanden tegen. De rechte bovenrand wipt als een wip en de tanden glijden eroverheen. Dit heet het palet." },
    balance: { name: "Onrust", note: "Een ring met gewichtjes aan het uiteinde van de lange as. Hij zwaait heen en weer en laat de halve schijf meewippen. Hier is hij vaag getekend. Kies hem om hem massief te zien." },
    spring: { name: "Onrustveer", note: "Een dunne opgerolde veer aan het uiteinde van de lange as. Ze trekt de onrust terug naar het midden, zodat die blijft zwaaien." }
  },
  controls: { ib: { label: "Gewichtjes op de onrust", presets: { "0.5": "Licht", "1": "Gemiddeld", "2": "Zwaar" } } },
  readouts: { beat: "Slagen", swing: "Uitslag" },
  how: [
    "Je kijkt langs de as van de onrust. De laagste tanden van beide wielen komen recht op je af, vlak boven de as. De halve schijf staat dwars in hun weg. Kijk hoe de rechte bovenrand wipt als een wip. Als het rechteruiteinde omhoog staat, loopt een tand van het rechterwiel tegen de platte kant van de schijf en blijft staan.",
    "De onrust zwaait terug en het rechteruiteinde zakt. Als de rand onder de tand komt, gaat de tand er verder overheen. De rand is schuin afgesneden, dus de tand duwt hem nog verder omlaag terwijl hij erover glijdt. Die duw houdt de onrust in beweging. Als de tand voorbij is, springen beide wielen vooruit tot een tand van het linkerwiel tegen de platte kant botst, waar nu het linkeruiteinde omhoog staat. Bij de volgende zwaai gebeurt hetzelfde met het linkerwiel.",
    "De onrust en zijn veer bepalen het tempo. Zware gewichtjes maken de onrust traag om te draaien, dus de slagen komen verder uit elkaar. Probeer Licht, dan Zwaar en tel de slagen."
  ],
  note: "Dit model is nagebouwd naar Brown's twee tekeningen en zijn beschrijving. Brown laat de wielen, de as en de halve schijf zien. De onrust, de onrustveer en haar paal, de standaards, de basis, de schuine kant van de halve schijf en alle maten zijn verzonnen. De onrust, de onrustveer en het frame zijn vaag getekend, zodat de wielen en de halve schijf goed te zien zijn. Het gewicht dat de wielen laat draaien is weggelaten. De wrijving tussen een tand die stilstaat en de schijf is weggelaten, en de wrijving die de zwaai gelijkmatig houdt is een eenvoudige gok.",
  values: { " a min": " per min" },
  text: "Een echappement voor een klok of horloge; 300 is een vooraanzicht en 301 een zijaanzicht. Het palet wordt afwisselend bewogen door de tanden van het ene en het andere van twee echappementswielen."
});
