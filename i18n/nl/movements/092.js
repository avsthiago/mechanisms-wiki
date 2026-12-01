M507.tr(92, {
  title: "Kruk en drijfstang",
  lede: "Een zwaar wiel draait en een pen op de zijkant beweegt in een cirkel rond. Een stang verbindt de pen met een blok dat alleen in een rechte lijn kan glijden. Zo wordt het draaien van het wiel een heen-en-weer duw. Stoommachines werken zo.",
  alt: "Een groot wiel met spaken op een as links, met een pen op de zijkant dicht bij de rand. Een platte stang loopt van de pen naar een blok rechts. Het blok glijdt tussen twee vaste staven.",
  parts: {
    wheel: { name: "Vliegwiel en kruk", note: "Een zwaar wiel op een as. Een korte arm, de kruk, zit vast aan de zijkant. Het gewicht van het wiel houdt het soepel draaiend." },
    pin: { name: "Krukpen", note: "De pen aan het uiteinde van de kruk. Hij gaat rond in een cirkel. Kijk ernaar." },
    rod: { name: "Drijfstang", note: "Een platte staaf van de krukpen naar het glijdende blok. Het ene uiteinde gaat rond in een cirkel, het andere gaat heen en weer, dus de staaf zwaait van links naar rechts." },
    block: { name: "Kruiskop", note: "Het blok dat tussen twee vaste staven glijdt. Het kan alleen in een rechte lijn bewegen." }
  },
  controls: { l: { label: "Lengte van de stang", options: { "160": "Kort", "200": "Zoals getekend", "320": "Lang" } } },
  readouts: { x: "Kruiskop", v: "Snelheid", a: "Scheefstand van de stang" },
  how: [
    "De krukpen gaat rond in een cirkel. De stang duwt en trekt aan het blok, en de staven laten het blok alleen in een rechte lijn bewegen. Eén omwenteling van het wiel geeft één weg heen en één terug.",
    "Het blok beweegt niet met gelijke snelheid. Aan elk uiteinde staat het even stil. Doordat de stang scheef staat, beweegt het blok sneller in de helft van de weg die ver van het wiel ligt dan in de helft dichtbij het wiel.",
    "Probeer Kort, dan Lang. Een langere stang staat minder scheef, dus de twee helften van de weg lijken meer op elkaar. Kijk hoe de scheefstand en de snelheid kleiner of groter worden."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De as, het lager, het voetstuk, de pilaren onder de geleidestaven, de kappen op de pen en alle afmetingen zijn verzonnen. Brown's geleidestaven lopen over de rand van de tekening. De kortere en langere stangen zijn toegevoegd om te vergelijken.",
  text: "Gewone krukbeweging."
});
