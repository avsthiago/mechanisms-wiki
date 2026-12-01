M507.tr(327, {
  title: "Rolgeleider voor een zuigerstang",
  lede: "Twee kleine wielen op de kruiskop rollen langs rechte staven in plaats van te glijden. Ze houden de zuigerstang recht en wrijven veel minder dan een glijdend blok. Het werd gebruikt op kleine machines in Frankrijk.",
  alt: "Een lange drijfstang loopt van een kruk omlaag naar een dwarsbalk met aan elk uiteinde een wiel. De wielen rollen tussen twee rechtopstaande staven. Een zuigerstang gaat omlaag vanaf de dwarsbalk. Achter staat een groot vliegwiel.",
  parts: {
    crank: { name: "Vliegwiel en kruk", note: "Een zwaar wiel op een as, met een korte arm en een pen aan het voorste uiteinde. Het gewicht van het wiel houdt de kruk gelijkmatig draaiend." },
    rod: { name: "Drijfstang", note: "Een lange stang van de krukpen omlaag naar de kruiskop. Hij helt een beetje van links naar rechts." },
    head: { name: "Kruiskop", note: "Een dwarsbalk vast aan de zuigerstang, met aan elk uiteinde een wiel. Hij kan alleen op en neer." },
    rollers: { name: "Rollen", note: "Twee wielen die langs de geleidestaven rollen. De donkere streep op elk laat zien dat hij draait. Ze draaien de tegengestelde kant op." },
    wrist: { name: "Pen van de kruiskop", note: "Houdt de drijfstang vast aan de kruiskop. Kijk hoe hij recht op en neer gaat." },
    piston: { name: "Zuigerstang en zuiger", note: "Gaat vanaf de kruiskop omlaag door de basis in de cilinder." }
  },
  controls: { r: { label: "Slag van de kruk", presets: { "14": "Kort", "24": "Gemiddeld", "34": "Lang" } } },
  readouts: { p: "Kruiskop", n: "Rollen gedraaid", t: "Stang helt" },
  closed: "Cilinder",
  how: [
    "De kruiskop heeft aan elk uiteinde een wiel. De twee wielen lopen tussen twee rechte staven. Terwijl de drijfstang de kruiskop op en neer duwt, rollen de wielen langs de staven.",
    "Een rollend wiel wrijft niet. Het linkerwiel rolt op zijn linkerkant en het rechterwiel op zijn rechterkant, dus ze draaien de tegengestelde kant op. De stang helt een beetje, en de staven vangen zijn zijwaartse duw op.",
    "De wielen draaien één keer rond als de kruiskop even ver gaat als de afstand rond de rand. Probeer een korte slag, dan een lange. Kijk naar de strepen en het aantal keren dat ze draaien. Kies Dicht om de cilinder te zien zoals hij van buiten eruitziet."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown laat de stang, de kruiskop met zijn rollen en de staven zien. Het vliegwiel is erachter getekend. Het frame, de dwarsbalk, het lager, de krukarm, de cilinder met zijn deksel en alle maten zijn verzonnen. De cilinder is doorzichtig, zodat je de zuiger kunt zien. De rollen draaien precies zo snel als nodig is om te rollen zonder te slippen.",
  values: { " turns": " keer" },
  text: "Verschilt van 326 doordat rollen in de plaats zijn gekomen van de geleiders op de kruiskop, waarbij deze rollen tegen rechte geleidestaven A, A werken die aan het frame zijn bevestigd. Dit wordt gebruikt voor kleine machines in Frankrijk."
});
