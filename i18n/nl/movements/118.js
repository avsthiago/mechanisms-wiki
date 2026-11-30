M507.tr(118, {
  title: "De slag verdubbelen",
  lede: "Een klein tandwiel rijdt tussen twee getande staven, tandheugels genoemd. De onderste tandheugel staat vast en de bovenste kan glijden. Als het tandwiel wordt voortgeduwd, beweegt de bovenste tandheugel twee keer zo ver als het midden van het tandwiel. Een korte duw geeft een lange slag.",
  alt: "Een getand tandwiel zit tussen een lange getande staaf erboven en een kortere getande staaf eronder. Een schuine stang van links is verbonden met het midden van het tandwiel. Uiterst links zwaait een kruk met een pen de stang. Alles staat tegen een rechtopstaande plaat.",
  parts: {
    crank: { name: "Kruk", note: "Een arm die draait op een as in de plaat. Zijn pen gaat rond in een cirkel en duwt de stang." },
    rod: { name: "Drijfstang", note: "Een staaf van de krukpen naar het midden van het tandwiel. Hij duwt het tandwiel heen en weer langs de tandheugels." },
    pinion: { name: "Tandwiel", note: "Het kleine tandwiel. Het wordt door de stang gedragen en rolt langs de vaste tandheugel, dus het draait terwijl het beweegt. De rode streep laat het draaien zien." },
    fixrack: { name: "Vaste tandheugel", note: "De onderste getande staaf. Hij beweegt nooit. Hij laat het tandwiel draaien terwijl dat erlangs wordt geduwd." },
    toprack: { name: "Glijdende tandheugel", note: "De bovenste getande staaf. Hij glijdt in een geleider en beweegt twee keer zo ver als het midden van het tandwiel. Kijk ernaar." }
  },
  controls: { throw: { label: "Krukarm", options: { "30": "Kort", "60": "Middel", "90": "Lang" } } },
  readouts: { g: "Midden van het tandwiel", t: "Bovenste tandheugel" },
  how: [
    "De kruk duwt de stang, en de stang draagt het tandwiel heen en weer. Het tandwiel rolt over de vaste onderste tandheugel, dus het draait terwijl het gaat. Zijn bovenste tanden duwen de bovenste tandheugel voort.",
    "Denk aan het midden van het tandwiel dat een bepaalde weg aflegt. De bovenkant van een rollend tandwiel beweegt twee keer zo snel als zijn midden. Dus de bovenste tandheugel gaat twee keer zo ver als het midden van het tandwiel, in dezelfde richting. Kijk naar de twee meters: de ene is altijd het dubbele van de andere.",
    "Probeer Kort, dan Lang. Het midden van het tandwiel reist elke keer verder, en de bovenste tandheugel altijd twee keer zoveel."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown toont alleen de stang, het tandwiel en de twee tandheugels. De kruk, de rechtopstaande plaat, de geleidestrook boven de glijdende tandheugel, het voetstuk onder de vaste tandheugel en alle afmetingen en aantallen tanden zijn verzonnen. De keuze van de krukarm is toegevoegd om de verdubbeling bij verschillende slagen te laten zien.",
  text: "Een manier om de slaglengte van een zuigerstang of de worp van een kruk te verdubbelen. Een rondsel dat draait op een spil die aan de drijfstang of pitman is bevestigd, grijpt in een vaste tandheugel. Een andere tandheugel, gedragen door een geleidestang erboven en ingrijpend in de tegenovergestelde zijde van het rondsel, kan vrij heen en weer bewegen. Nu, omdat de drijfstang de volle slaglengte aan het rondsel meedeelt, zou deze de bovenste tandheugel dezelfde afstand laten afleggen als de onderste tandheugel eveneens beweegbaar was. Maar omdat deze laatste vaststaat, wordt het rondsel gedwongen te draaien, en legt de bovenste tandheugel bijgevolg de dubbele afstand af."
});
