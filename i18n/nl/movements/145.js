M507.tr(145, {
  title: "Balans, kruk en vliegwiel",
  lede: "Een balans wiegt op en neer en laat via een keten van stangen een kruk en een zwaar wiel rond en rond draaien. Een korte hefboom op een kleine paal houdt het gewricht in de keten op een gelijkmatige baan. Zo wordt een wiegende beweging een soepele draaiende.",
  alt: "Een groot vliegwiel met vier spaken links, met een korte krukarm op zijn zijkant. Een lange stang loopt van de krukpen naar rechts, eindigend bij een gewricht. Een korte hefboom draait op een kleine paal rechts van dat gewricht. Een rechtopstaande stang stijgt van het gewricht naar het linkereind van een platte balans bovenaan, die op zijn rechtereind draait.",
  parts: {
    wheel: { name: "Vliegwiel en kruk", note: "Een zwaar wiel met vier spaken en een korte arm, de kruk, op zijn zijkant. Het gewicht van het wiel houdt het soepel draaiend." },
    beam: { name: "Balans", note: "Een platte arm die op en neer wiegt op een draaipunt aan zijn rechtereind. Zijn linkereind trekt en duwt de rechtopstaande stang." },
    rods: { name: "Stangen", note: "Twee dunne staven. Een hangt aan de balans. De andere verbindt de krukpen met hetzelfde gewricht onderaan." },
    lever: { name: "Hefboom en paal", note: "Een korte hefboom die op een kleine paal draait. Zijn vrije eind is het gewricht waar de twee stangen samenkomen, zodat dat gewricht alleen langs een kleine boog kan zwaaien." },
    joint: { name: "Gewricht", note: "De pen waar de hefboom en beide stangen samenkomen. Kijk hoe hij langs zijn boog op en neer zwaait." }
  },
  controls: { r: { label: "Krukarm", options: { "28": "Kort", "38": "Middel", "48": "Lang" } } },
  readouts: { b: "Kanteling balans", l: "Kanteling hefboom", w: "Wiel" },
  how: [
    "De balans wiegt. Zijn linkereind beweegt een dunne stang op en neer. De stang beweegt een gewricht, en een lange staaf van dat gewricht trekt de krukpen rond de as van het wiel.",
    "Het gewricht wordt ook vastgehouden door een korte hefboom op een kleine paal. De hefboom laat het gewricht langs een kleine boog zwaaien, zodat de lange staaf de kruk altijd in een zinvolle richting duwt. De kruk gaat helemaal rond en het zware wiel voert hem langs de stugge plekken.",
    "Probeer een korte krukarm, dan de lange. Een langere arm laat het gewricht hoger zwaaien en de balans verder wiegen. Kijk naar de cijfers van de kanteling."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown tekent de hefboom vlak. Hier staat hij in het begin een beetje omhoog gekanteld zodat de stangen de kruk helemaal kunnen rondkrijgen. De paal voor de hefboom, de paal voor het draaipunt van de balans, de voet, het lager achter het wiel, de as, de pennen en alle maten zijn verzonnen. De kortere krukarmen zijn toegevoegd om te vergelijken.",
  text: "Heen en weer gaande kromlijnige beweging van de balans geeft een doorlopende draaiende beweging aan de kruk en het vliegwiel. De kleine standaard links, waaraan het ene eind is bevestigd van de hefboom waarmee de balans door de drijfstang is verbonden, heeft een horizontale heen en weer gaande rechtlijnige beweging."
});
