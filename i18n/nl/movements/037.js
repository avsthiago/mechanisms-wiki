M507.tr(37, {
  title: "Kegelrondsel en spiraalstiften",
  lede: "Een getande kegel draait met een vaste snelheid. Hij drijft een tweede kegel aan die tijdens elke omwenteling sneller gaat en dan weer terugvalt tot langzaam. De truc is een rij stiften die in een spiraal om de tweede kegel omhoog klimt.",
  alt: "Twee kegels staan naast elkaar op rechtopstaande assen. De linker kegel is boven breed en heeft lange tanden over zijn hele schuine vlak. De rechter kegel is onder breed en draagt een rij stiften die in een spiraal omhoog klimt. De stiften passen tussen de tanden waar de twee hellingen elkaar ontmoeten.",
  parts: {
    drive: { name: "Getande kegel", note: "Een kegel met tanden over de hele lengte van zijn helling. Hij draait met een vaste snelheid en doet het aandrijven." },
    driven: { name: "Stiftenwiel", note: "Een kegel die andersom staat, gedraaid door zijn stiften. Hij is langzaam als een lage stift wordt geduwd en snel als een hoge." },
    studs: { name: "Stiften", note: "Korte pennen in een spiraal die om het stiftenwiel omhoog klimt. Kijk naar de rode. Dat is de stift die de tanden nu duwen." }
  },
  controls: { spiral: { label: "Spiraal van stiften", options: { steep: "Steile klim", gentle: "Zachte klim" } } },
  readouts: { in: "Aandrijving", out: "Aangedreven" },
  how: [
    "De linker kegel draait gelijkmatig. Een van zijn tanden pakt een stift op de rechter kegel en duwt die voort. Dan pakt de volgende tand de volgende stift. De stift die wordt geduwd is rood. De twee kegels draaien de andere kant op, dus de aangedreven snelheid heeft een minteken.",
    "De stiften klimmen in een spiraal om de rechter kegel. Laag onderaan is de getande kegel dun en het stiftenwiel breed, dus draait het stiftenwiel langzaam. Hoger is de getande kegel breed en het stiftenwiel dun, dus draait dezelfde duw het stiftenwiel veel sneller. Elke stift zit hoger dan de vorige, dus het stiftenwiel versnelt stap voor stap.",
    "Na de bovenste stift komt de onderste stift weer langs en valt de snelheid in één keer terug. Probeer Steile klim, dan Zachte klim. Kijk naar de aangedreven snelheid en zie welke spiraal haar meer verandert."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown zegt niet welke kegel aandrijft, hoe ver de spiraal klimt of wat er gebeurt als ze ophoudt. Hier drijft de getande kegel aan en gaat de spiraal één keer rond, dus het stiftenwiel valt bij elke omwenteling met een klap van zijn snelste naar zijn langzaamste. De snelheid verandert in kleine stappen, één per stift. Het onderstel, de maten, het aantal tanden en stiften en de zachte spiraal zijn verzonnen.",
  values: {},
  text: "Gelijkmatige omgezet in wisselende draaibeweging. Het kegelwiel of rondsel links heeft tanden die over de hele breedte van zijn vlak zijn gesneden. Zijn tanden werken samen met een spiraalvormig geplaatste reeks stiften op een kegelvormig wiel."
});
