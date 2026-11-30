M507.tr(482, {
  title: "Gasregelaar",
  lede: "De druk in de gasleiding van een stad gaat op en neer, en het aantal lampen dat brandt verandert ook. Deze regelaar houdt het gas naar de branders toch op een gelijkmatige druk. Een drijvende klok voelt de druk en bedient een kleine klep.",
  alt: "Een ronde doos, doormidden gesneden, met een gewelfd deksel. Binnenin heeft een grote omgekeerde klok zijn rand in een ring kwik. Een stang van de klok bedient een hefboom, en aan het andere uiteinde daarvan zit een kleine kopvormige klep boven het einde van de toevoerpijp. De ingekerfde rand van de klep staat in een eigen ring kwik. De afvoerpijp gaat linksonder naar buiten.",
  parts: {
    bell: { name: "Klok", note: "Een grote omgekeerde beker. Het gas dat naar de branders gaat vult hem en duwt tegen zijn dak omhoog. Zijn rand staat in kwik, dus er lekt geen gas omheen." },
    valve: { name: "Klep", note: "Een kleine omgekeerde beker boven het einde van de toevoerpijp. Het gas ontsnapt door inkepingen in zijn rand, vlak boven het kwik. Als hij naar beneden wordt geduwd, zinken de inkepingen weg en laten ze minder gas door." },
    lever: { name: "Hefboom", note: "Wipt op een paal. Als de klok stijgt, duwt hij de klep naar beneden." },
    mercury: { name: "Kwik", note: "Een zwaar, vloeibaar metaal, in twee ringen. Het sluit de randen van de klok en de klep af en laat ze toch op en neer gaan." }
  },
  controls: { n: { label: "Branders aan" } },
  readouts: { m: "Leiding", o: "Branders", v: "Klep" },
  speed: { label: "Schommelingen in de leiding", unit: " /min" },
  closed: "Doos",
  how: [
    "Gas uit de leiding komt via de pijp rechts omhoog en gaat door de inkepingen van de kleine klep naar buiten. Het vult de ruimte onder de grote klok, en vandaar gaat het door de pijp links naar de branders. Het gas onder de klok duwt tegen zijn dak omhoog.",
    "Als de druk stijgt, wordt de klok omhooggeduwd. De hefboom duwt dan de klep naar beneden, de inkepingen zinken in het kwik en er komt minder gas door. Als de druk daalt, zakt de klok en gaat de klep verder open. De klok komt tot rust waar het gas net zijn gewicht draagt, dus de druk naar de branders blijft vrijwel gelijk.",
    "De klok is veel groter dan de klep, dus de duw tegen de klok wint. Kijk hoe de druk in de leiding schommelt terwijl de druk bij de branders bijna niet verandert. Laat dan 2 branders branden, daarna 12, en kijk hoe ver de klep opengaat. Kies Dicht om de regelaar te zien zoals hij van buiten eruitziet."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De doos is rond en doormidden gesneden, zodat je erin kunt kijken. De paal voor de hefboom, de afmetingen, het gewicht van de klok en de drukken zijn verzonnen, en het uitzicht van buiten op de klep is weggelaten. Het kwik is vlak getekend; in een echte regelaar duwt het gas het een stukje omlaag in de klok en de klep.",
  values: {},
  keep: ["kPa"],
  text: "Gasregelaar (Powers' patent) om de gastoevoer naar alle branders van een gebouw of woning gelijk te maken, ondanks schommelingen in de druk van de leiding of schommelingen door het openen of sluiten van het gas naar een willekeurig aantal branders. De regelklep, D, waarvan een apart aanzicht van buiten is gegeven, is boven de toevoerpijp, E, geplaatst en door een hefboom, d, verbonden met een omgekeerde beker, H, waarvan de onderranden, evenals die van de klep, in goten met kwik staan. Er ontsnapt geen gas rond de beker, H, maar er zijn inkepingen, b, in de klep om het gas over het oppervlak van het kwik te laten gaan. Naarmate de gasdruk toeneemt, werkt die op het binnenoppervlak van de beker, H, dat groter is dan dat van de klep, en de beker wordt daardoor opgetild, waardoor de klep in het kwik zakt, de opening van de inkepingen, b, kleiner wordt en de hoeveelheid gas die doorgaat afneemt. Naarmate de druk afneemt, ontstaat het tegenovergestelde resultaat. De uitlaat naar de branders is bij F."
});
