M507.tr(474, {
  title: "Aeolipile van Hero",
  lede: "Een holle bol draait op twee pijpen boven een pot kokend water. Stoom vult de bol en schiet uit gebogen armen, en de bol draait de andere kant op. Hij werd meer dan 2000 jaar geleden in het oude Egypte gemaakt en wordt vaak de eerste stoommachine genoemd.",
  alt: "Een ronde pot met deksel, op vier gebogen poten boven een klein vuur. Twee rechtopstaande pijpen komen uit het deksel en houden een bol tussen zich in. Vier gebogen armen steken rond de bol uit en aan hun uiteinden komt stoom.",
  parts: {
    pot: { name: "Ketel", note: "Een gesloten pot met water boven het vuur. De stoom kan nergens heen dan door de twee pijpen omhoog." },
    ball: { name: "Bol", note: "Hol en vrij om te draaien op de uiteinden van de twee pijpen. Stoom vult hem van beide kanten." },
    arms: { name: "Gebogen armen", note: "Korte pijpen met aan het uiteinde een bocht van een rechte hoek. Elke arm spuit stoom opzij, langs de cirkel. Kijk naar de rode ring op een ervan om de omwentelingen te tellen." },
    fire: { name: "Vuur", note: "Verwarmt het water. Een groter vuur maakt sneller stoom, dus de stoom binnenin duwt harder." }
  },
  controls: { fire: { label: "Vuur", options: { low: "Laag", high: "Hoog" } } },
  speed: false,
  readouts: { w: "Bol", p: "Stoom" },
  how: [
    "Het vuur laat het water in de gesloten pot koken. De stoom gaat door de twee pijpen omhoog en de bol in. Zijn enige uitweg is door de gebogen armen, dus hij schiet uit hun uiteinden in vier stralen.",
    "Als een straal stoom uit een arm wordt geduwd, wordt de arm de andere kant op teruggeduwd. Deze duw heet reactie. Alle vier de stralen wijzen dezelfde kant op, dus alle vier de duwen laten de bol de tegenovergestelde kant op draaien. De bol versnelt tot de lucht en de wrijving op de pijpen hem even hard tegenhouden als de stralen duwen.",
    "Kijk hoe hij vanuit stilstand begint als de stoom zich opbouwt. Probeer dan een laag vuur en een hoog vuur en vergelijk hoe snel de rode ring rondgaat."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Het vuur onder de pot, het aantal armen en alle maten zijn verzonnen. De stoomgetallen zijn slechts een richtlijn. De manier waarop de bol versnelt is vereenvoudigd: een constante duw van de stralen tegen een weerstand die met de snelheid groeit.",
  values: { " rpm": " rpm", " kPa": " kPa" },
  keep: ["kPa"],
  text: "Aeolipile of Hero's stoomspeelgoed, beschreven door Hero van Alexandrië, 130 jaar v. Chr., en nu beschouwd als de eerste stoommachine, wiens roterende vorm het kan worden geacht voor te stellen. Uit het onderste vat, of de ketel, stijgen twee pijpen op die stoom naar het bolvormige vat erboven voeren en de pennen vormen waarop dit vat in de richting van de pijlen wordt laten draaien door het ontsnappen van stoom door een aantal gebogen armen. Dit werkt volgens hetzelfde principe als Barker's molen, 438 in deze tabel."
});
