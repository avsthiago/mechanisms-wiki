M507.tr(300, {
  title: "Echappement met twee wielen",
  lede: "Twee getande wielen zitten naast elkaar op een as en een gewicht probeert ze te laten draaien. Een halve schijf op de schommelende as van een onrust staat ze in de weg. Hij laat een tand tegelijk door, eerst van het ene wiel en dan van het andere.",
  alt: "Een groot wiel van voren gezien, met lange haakvormige tanden rondom en vlak erachter een tweede wiel dat er precies zo uitziet, met zijn tanden zichtbaar in de openingen. Onder de wielen loopt een dunne as van links naar rechts. In het midden van de as, onder de laagste tanden, staat een kleine rechtopstaande plaat, een halve schijf van de zijkant gezien. Een ringvormige onrust met een opgerolde veer zit op het rechteruiteinde van de as.",
  parts: {
    front: { name: "Voorste wiel", note: "Een van de twee echappementswielen. Een gewicht, niet getoond, probeert ze allebei te laten draaien. Elke tand eindigt in een klein voetje. Kijk naar de rode tand." },
    back: { name: "Achterste wiel", note: "Het tweede echappementswiel, vast op dezelfde as. Zijn tanden zitten precies tussen de tanden van het voorste wiel." },
    pallet: { name: "Halve schijf", note: "Een halve schijf die op de onrustas zit, tussen de twee wielen. Zijn platte kanten houden de tanden tegen. Zijn rechte bovenrand is schuin afgesneden en de tanden glijden erover. Hij heet het palet." },
    balance: { name: "Onrust", note: "Een ring met gewichtjes op een lange as. Hij zwaait heen en weer en laat de halve schijf meeschommelen." },
    spring: { name: "Onrustveer", note: "Een fijne opgerolde veer. Ze trekt de onrust altijd terug naar het midden, zodat het wiel blijft zwaaien." }
  },
  controls: { ib: { label: "Gewichtjes op de onrust", presets: { "0.5": "Licht", "1": "Middel", "2": "Zwaar" } } },
  readouts: { beat: "Slagen", swing: "Zwaai" },
  how: [
    "De laagste tanden van beide wielen lopen van rechts naar links, vlak boven de onrustas. De halve schijf staat dwars in hun pad. Als de onrust een kant op is gedraaid, staat de voorhoek van de halve schijf omhoog en de achterhoek omlaag. Een tand van het voorste wiel loopt tegen de platte kant van de schijf en stopt. Hij drukt langs de as, dus hij kan de onrust niet laten draaien.",
    "De onrust zwaait terug en de voorhoek zakt. Als de bovenrand onder de tand zakt, gaat de tand er overheen verder. De rand loopt schuin, dus de tand duwt hem verder omlaag terwijl hij erover glijdt. Die duw houdt de onrust gaande. Als de tand vrij is, springen beide wielen verder tot een tand van het achterste wiel tegen de platte kant botst, waar de achterhoek nu omhoog staat. Bij de volgende zwaai gebeurt hetzelfde met het achterste wiel.",
    "De onrust en zijn veer bepalen het tempo. Zware gewichtjes maken de onrust traag om te draaien, dus de slagen liggen verder uit elkaar. Probeer Licht en dan Zwaar, en tel de slagen."
  ],
  note: "Dit model is nagebouwd naar Brown's twee tekeningen en zijn beschrijving. Brown toont de wielen, de as en de halve schijf. De onrust, de onrustveer en zijn paal, de palen, de voet, de helling op de halve schijf en alle maten zijn verzonnen. Het gewicht dat de wielen laat draaien is weggelaten. Wrijving tussen een rustende tand en de schijf is weggelaten en de wrijving die de zwaai gelijkmatig houdt is een eenvoudige schatting.",
  values: { " a min": " per min" },
  text: "Een klok- of horloge-echappement; 300 is een vooraanzicht en 301 een zijaanzicht. Op het palet werken afwisselend de tanden van het ene en het andere van twee echappementswielen."
});
