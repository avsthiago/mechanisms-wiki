M507.tr(119, {
  title: "Eindeloze tandheugel",
  lede: "Een klein tandwiel draait gelijkmatig één kant op, maar de lange staaf ernaast glijdt naar rechts en dan terug naar links. Het tandwiel loopt langs de bovenkant van de staaf, rond zijn uiteinde en terug langs de onderkant. Zo wordt een gelijkmatige draaiing een heen-en-weer duw.",
  alt: "Een lange platte staaf met ronde uiteinden heeft tanden langs de hele rand. Hij zit tussen een bovenbalk en een onderbalk, met een stang die uit elk uiteinde steekt. Een klein tandwiel grijpt in de tanden bovenop de staaf. Zijn as loopt door een lange gleuf in een rechtopstaande staaf.",
  parts: {
    pinion: { name: "Rondsel", note: "Het kleine tandwiel. Het draait de hele tijd dezelfde kant op. Kijk naar de rode streep om de omwentelingen te tellen." },
    rack: { name: "Eindeloze tandheugel", note: "Een lange staaf met tanden langs de hele rand, en een stang uit elk uiteinde. Hij glijdt naar links en rechts in twee palen. Hij kan niet draaien." },
    bar: { name: "Gleufstaaf", note: "Hij staat stil. De as van het rondsel glijdt op en neer in zijn gleuf, zodat het rondsel van de bovenkant van de tandheugel naar de onderkant kan gaan." }
  },
  controls: { dir: { label: "Rondsel draait", options: { ccw: "Tegen de klok in", cw: "Met de klok mee" } } },
  readouts: { turns: "Rondsel", pos: "Staaf" },
  how: [
    "Het kleine tandwiel, een rondsel genoemd, draait gelijkmatig. Het grijpt in de tanden langs de bovenkant van de tandheugel. Langs de bovenkant duwt het de tandheugel de ene kant op.",
    "Aan het eind van de tandheugel rolt het rondsel om het gebogen uiteinde. Zijn as glijdt langs de gleuf naar de onderkant. Langs de onderkant duwt dezelfde draaiing de tandheugel de andere kant op. Het rondsel verandert nooit van richting, maar de tandheugel gaat heen en komt terug. Een stang uit elk uiteinde houdt hem in een rechte lijn.",
    "Probeer Tegen de klok in, dan Met de klok mee. Kijk welke kant de staaf op beweegt terwijl het rondsel op de bovenste baan zit."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De twee palen, de bovenbalk, het voetstuk en alle afmetingen en aantallen tanden zijn verzonnen. De twee gaten die Brown in de tandheugel tekent, zijn weggelaten. De stangen zitten vast aan de achterkant van de tandheugel, zodat het rondsel er aan de voorkant omheen kan rond de uiteinden. De as van het rondsel wordt alleen door de gleuf vastgehouden, zoals Brown beschrijft. De tanden rond de gebogen uiteinden liggen gelijkmatig verdeeld langs de lus, dus ze grijpen goed in elkaar maar zijn geen exacte tandwieltanden.",
  values: { " turns": " omwentelingen" },
  text: "Heen-en-weergaande rechtlijnige beweging van de staaf die de langwerpige eindeloze tandheugel draagt, voortgebracht door de gelijkmatige draaiende beweging van het rondsel dat afwisselend boven en onder de tandheugel werkt. De as van het rondsel beweegt op en neer in de gleufstaaf en wordt erdoor geleid."
});
