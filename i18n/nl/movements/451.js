M507.tr(451, {
  title: "Perspomp met luchtkamer",
  lede: "Een perspomp duwt het water alleen naar buiten als de zuiger omlaag gaat, dus het water komt in stoten. Hier gaat het water eerst naar een gesloten koepel met lucht erin. De samengeperste lucht blijft duwen terwijl de zuiger weer omhoog gaat, dus het water stroomt gelijkmatig naar buiten.",
  alt: "Een pomp, middendoor gesneden. Rechts schuift een massieve zuiger in een buis die bovenaan open is, bewogen door een handle op een gebogen paal. Een kanaal loopt van de onderkant van de buis naar een scharnierende klep onder een hoge ronde koepel links. Een pijp loopt door de bovenkant van de koepel naar beneden en een tweede pijp verlaat de zijkant en buigt omhoog. Blauwe stippen laten het water zien, met lucht erboven in de koepel.",
  parts: {
    handle: { name: "Hendel en stang", note: "Duw het ronde uiteinde omlaag en de stang en de zuiger gaan omlaag." },
    piston: { name: "Zuiger", note: "Massief, met een leren band eromheen. Hij zuigt het water naar binnen als hij omhoog gaat en duwt het naar buiten als hij omlaag gaat." },
    valves: { name: "Kleppen", note: "Een deksel op de bodem van de buis laat water uit de put binnen. Een scharnierende klep onder de koepel laat het water de koepel in en houdt het tegen als het terug wil. Kijk naar de rode merktekens." },
    air: { name: "Luchtkamer", note: "Een gesloten koepel met lucht bovenin. Het water perst de lucht samen en de lucht duwt het water uit de twee uitlaatpijpen." },
    body: { name: "Pomphuis", note: "De buis waarin de zuiger schuift, de pijp uit de put en het kanaal naar de koepel." }
  },
  controls: { air: { label: "Lucht in de koepel", presets: { "10": "Een beetje", "50": "De helft", "100": "Vol" } } },
  readouts: { q: "Afgeleverd", s: "Slag", p: "Lucht" },
  speed: { label: "Slagen", unit: " per min" },
  closed: "Pomp",
  how: [
    "Kijk hoe de zuiger omlaag gaat. Hij duwt water door het kanaal, langs de klep en de koepel in. Het water kan niet snel genoeg weg, dus het stijgt in de koepel en perst de lucht erboven samen.",
    "Als de zuiger weer omhoog gaat, sluit de klep. De samengeperste lucht veert terug en blijft water uit de twee pijpen duwen, dus de stralen worden tussen de slagen amper zwakker. Na een paar slagen is de lucht even sterk samengeperst en stijgt en daalt het water maar een klein beetje in de koepel.",
    "Veel lucht werkt als een zacht kussen. Weinig lucht is stijf, dus die wordt snel samengeperst en veert snel terug. Probeer een volle koepel, dan weinig lucht, en kijk hoe de stralen in stoten gaan komen. Kies Gesloten om de pomp te zien zoals hij van buiten eruitziet."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening, die een doorsnede is. De voorste helft van de pomp is weggelaten, zodat je naar binnen kunt kijken. Het kanaal naar de koepel is getekend als één simpele pijp en de taille van de koepel is weggelaten. De maten, de vorm van de kleppen, hoe makkelijk het water uit de pijpen komt en de verzonnen maat voor de liters komen niet uit het boek. De pijpen zijn kort afgesneden en het model begint met de pomp vol water en de lucht al samengeperst.",
  values: { " L": " L", " bar": " bar", "Up": "Omhoog", "Down": "Omlaag", "Stopped": "Gestopt" },
  keep: ["bar"],
  text: "Perspomp, zoals de vorige, met een luchtkamer aan de uitlaat toegevoegd, om een constante stroom te krijgen. De uitlaat van de luchtkamer is op twee plaatsen getekend, en bij elk van beide kan water worden afgenomen. De lucht wordt door het water samengeperst tijdens de neerwaartse slag van de zuiger, en zet uit en drukt het water uit de kamer tijdens de opwaartse slag."
});
