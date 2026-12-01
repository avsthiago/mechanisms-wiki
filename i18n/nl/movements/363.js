M507.tr(363, {
  title: "Wip",
  lede: "Een lange plank rust in het midden op een paal. Twee kinderen zitten op de uiteinden en duwen om beurten af tegen de grond, zodat de plank op en neer wipt. Het is de eenvoudigste manier om een duw om te zetten in een heen-en-weergaande zwaai.",
  alt: "Een lange plank rust op een hoge paal. Ze staat scheef, met het linker eind hoog en het rechter eind laag. Op elk eind zit een klein figuurtje tegen een kort plankje.",
  parts: {
    left: { name: "Linker kind", note: "Zit op het linker eind. Als dit eind de grond raakt, duwt het kind af en tilt het eind op." },
    right: { name: "Rechter kind", note: "Zit op het rechter eind en duwt op dezelfde manier af tegen de grond. Let op dit kind als je het gewicht verandert." },
    plank: { name: "Plank", note: "Een lange plank die om het midden kantelt. Als het ene eind omlaag gaat, gaat het andere omhoog." },
    post: { name: "Paal", note: "De staander waarop de plank draait, vastgehouden door twee gebogen schoren. Hij beweegt niet." }
  },
  controls: { m: { label: "Rechter kind", options: { "30": "Even zwaar", "40": "Iets zwaarder", "60": "Twee keer zo zwaar" } } },
  speed: { label: "Tempo", unit: " duwen per min" },
  readouts: { t: "Helling", n: "Zwaaien" },
  how: [
    "Als het ene eind de grond raakt, duwt het kind daar af. Dat eind gaat omhoog en het andere eind zakt tot het de grond raakt. Dan duwt het andere kind af, en de plank zwaait terug.",
    "De zwaartekracht trekt elk kind omlaag, en elke trek draait de plank om de paal. Twee gelijke kinderen op gelijke afstand draaien de plank even hard in tegengestelde richting, dus de plank is in evenwicht. Zelfs een kleine duw kan haar dan helemaal overhalen.",
    "Maak het rechter kind zwaarder en de plank is niet meer in evenwicht. Het zware eind blijft omlaag en de duw tilt het misschien maar een stukje op. Probeer Even zwaar, dan Iets zwaarder, dan Twee keer zo zwaar."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown tekent geen kinderen; de twee figuurtjes, de grond, de basis en alle maten zijn verzonnen. De plank stopt waar haar eind de grond raakt, iets lager dan in de tekening. De duwen zijn getimed op elke landing. De gewichten en de zwaai komen uit echt evenwicht en echte zwaartekracht. De keuze van het gewicht van het kind is toegevoegd om te vergelijken.",
  values: {},
  text: "Wip, een van de eenvoudigste voorbeelden van een beperkte slingerende of afwisselende cirkelbeweging."
});
