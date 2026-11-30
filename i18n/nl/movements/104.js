M507.tr(104, {
  title: "Worm, wiel en slede",
  lede: "Een lange schroef, een worm genoemd, ligt over de bovenkant van een tandwiel. Draai de worm en het tandwiel draait langzaam. Draai in plaats daarvan het tandwiel en het loopt langs de worm, en neemt zijn slede mee. Zo bewegen draaibanken een snijgereedschap in kleine, precieze stappen.",
  alt: "Een lange horizontale schroef die aan beide uiteinden wordt vastgehouden. Eronder staat een tandwiel met een rode tand op een rechtopstaande paal. De paal zit vast aan een blok dat langs een lang bed met korte streepjes kan glijden.",
  parts: {
    screw: { name: "Worm", note: "Een lange schroef met aan één uiteinde een handwiel. Zijn draad zit in de ruimtes tussen de tanden van het wormwiel." },
    wheel: { name: "Wormwiel", note: "Een tandwiel onder de worm. Kijk naar de rode tand om te zien hoe ver het is gedraaid." },
    slide: { name: "Slede", note: "Een blok met een paal die het wiel vasthoudt. Hij loopt langs het bed. De rode wijzer laat zien waar hij op de streepjes staat." }
  },
  controls: { drive: { label: "Draaien", options: { screw: "De worm", wheel: "Het wormwiel" } } },
  readouts: { in: "Worm", wh: "Wormwiel", sl: "Slede" },
  speed: { label: "Draaisnelheid", unit: " tpm" },
  how: [
    "Draai de worm. Zijn draad schuift zijwaarts onder het wormwiel, en elke draad duwt één tand verder. Het wormwiel draait, maar slechts één tand per omwenteling van de worm. De slede beweegt niet.",
    "Draai nu in plaats daarvan het wormwiel. De worm kan niet draaien, dus het wormwiel moet langs zijn draad klimmen, zoals een tandwiel dat over een tandheugel rolt. De slede gaat mee. Eén hele omwenteling van het wormwiel verplaatst de slede de lengte van zijn rand.",
    "Probeer eerst de worm te draaien, dan het wormwiel, en kijk elke keer naar de slede en de rode tand. Als de slede het eind van de schroef bereikt, draait het de andere kant op."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Het bed, de twee palen die de worm vasthouden, het handwiel, de streepjes op het bed, de afmetingen en het aantal tanden zijn verzonnen. Brown zegt niet welk deel stilstaat. Hier staat de slede vast als de worm draait, en de worm staat vast als het wormwiel draait. Het wormwiel heeft gewone rechte tanden, zoals getekend. Een echt wiel heeft schuine, uitgeholde tanden.",
  values: { " turns": " omwentelingen", " rpm": " tpm" },
  text: "Hierin wordt draaiende beweging aan het wiel gegeven door de draaiing van de schroef, of rechtlijnige beweging aan de slede door de draaiing van het wiel. Gebruikt in schroefsnijbanken en slededraaibanken."
});
