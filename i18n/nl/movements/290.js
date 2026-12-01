M507.tr(290, {
  title: "Slingerechappement",
  lede: "Hier draagt de slingerstang een ring die helemaal om het echappementswiel hangt. Twee kleine richels aan de binnenkant van de ring vangen om beurten een tand. Elke zwaai van de slinger laat het wiel een halve tand verder gaan.",
  alt: "Een klein wiel met zeven haakvormige tanden zit in een ronde ring. De ring is een deel van een lange slingerstang die aan een pen hoog erboven hangt en onder de ring doorloopt. Twee kleine richels steken naar binnen uit de ring, een links en een rechts, op dezelfde hoogte als het midden van het wiel.",
  parts: {
    wheel: { name: "Echappementswiel", note: "Een gewicht, niet getoond, probeert het steeds rechtsom te draaien. Kijk hoe de rode tand in stappen rondgaat." },
    ring: { name: "Ring en richels", note: "De ring zwaait met de slinger van links naar rechts. De richel aan elke kant is een palet. Als een richel onder een tand schuift, schuift de andere eronder uit." },
    pend: { name: "Slinger", note: "De stang hangt aan de pen bovenaan, met de ring in het midden vastgemaakt en een gewicht onderaan. Zijn lengte bepaalt het tempo." }
  },
  controls: { len: { label: "Lengte van de slinger", presets: { "540": "Kort", "620": "Middel", "700": "Lang" } } },
  readouts: { beat: "Slagen", swing: "Zwaai", rec: "Teruggeduwd" },
  how: [
    "Het gewicht probeert het wiel rechtsom te draaien. Rechts komt de punt van een tand op de platte bovenkant van een richel te liggen en stopt. Het wiel kan niet bewegen.",
    "De slinger zwaait de ring naar rechts en de richel schuift onder de tand uit. De tand loopt langs het schuine eind van de richel omlaag en duwt hem verder dezelfde kant op. Die duw houdt de slinger gaande. Het wiel draait tot een tand links onder de andere richel komt, die net naar binnen is gegaan. Bij de zwaai terug gebeurt hetzelfde links. De platte vlakken bewegen de rustende tand ook een beetje bij elke zwaai, dus het wiel wordt licht teruggeduwd. Het getal bij Teruggeduwd laat zien hoe ver.",
    "De slinger bepaalt het tempo. Een lange slinger zwaait langzamer, dus de slagen liggen verder uit elkaar. Probeer Kort en dan Lang, en tel de slagen."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown geeft geen beschrijving behalve de naam, dus hoe de richels werken is uit de tekening afgeleid. De schuine eindes van de richels, het gewicht onderaan de stang, de pen bovenaan, de achterplaat en de maten zijn verzonnen. De ruggen van de tanden zijn meer uitgehold dan getekend, zodat de richels ruimte hebben. Het gewicht dat het wiel laat draaien is weggelaten en zijn trek wordt als constant genomen. De tanden glijden zonder wrijving over de richels en alleen de slinger en het wiel worden een beetje afgeremd.",
  values: { " a min": " per min" },
  text: "Een andere soort slingerechappement."
});
