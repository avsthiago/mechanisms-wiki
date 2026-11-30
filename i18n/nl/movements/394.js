M507.tr(394, {
  title: "Parsons' eindeloze tandheugel",
  lede: "Een stoomzuiger duwt een lang frame heen en weer. Tanden langs de hele binnenkant van het frame draaien een klein tandwiel, steeds dezelfde kant op. Zo wordt de heen-en-weerduw een gelijkmatige draaiing, zonder kruk.",
  alt: "Een lang plat frame met ronde uiteinden en tanden langs de hele binnenkant van de opening. Een klein tandwiel zit in de opening en grijpt in de bovenste rij tanden. Een stang loopt van het rechteruiteinde van het frame een doorzichtige stoomcilinder in, die op twee pennen wipt.",
  parts: {
    rack: { name: "Eindeloze tandheugel", note: "Een frame met tanden langs de hele binnenkant van de opening, en een stang naar de zuiger. De stoom duwt het heen en weer." },
    pinion: { name: "Rondsel", note: "Een klein tandwiel, een rondsel genoemd, op een as die op zijn plaats blijft. Het draait altijd dezelfde kant op. Kijk naar de rode streep om de omwentelingen te tellen." },
    flanges: { name: "Twee flenzen", note: "Twee ronde platen achter het tandwiel, een grote en een kleine. Ze lopen in een groef in de zijkant van het frame en houden de tanden van het tandwiel in elkaar." },
    piston: { name: "Zuiger", note: "De stoom duwt hem heen en weer in de cilinder. Zijn stang zit vast aan het frame." }
  },
  controls: { dir: { label: "Rondsel draait", options: { ccw: "Tegen de klok in", cw: "Met de klok mee" } } },
  closed: "Cilinder",
  readouts: { turns: "Rondsel", pos: "Zuiger" },
  how: [
    "De stoom duwt de zuiger en de zuigerstang duwt het frame. Het frame heeft tanden langs de hele binnenkant van de opening. Het kleine tandwiel, een rondsel genoemd, zit erin en grijpt in de bovenste rij.",
    "Als het frame de ene kant op gaat, draaien de bovenste tanden het rondsel. Aan het eind van de slag rolt het rondsel om het gebogen uiteinde en komt bij de onderste rij. Nu komt het frame terug en de onderste tanden draaien het rondsel dezelfde kant op als eerst. Het frame moet hiervoor een beetje stijgen en dalen, dus de cilinder wipt op twee pennen. Twee flenzen achter het rondsel lopen in een groef op het frame en voorkomen dat de tanden losraken.",
    "Probeer Tegen de klok in, dan Met de klok mee. Kijk welke kant het frame op gaat terwijl het rondsel op de bovenste rij zit. Kies Gesloten om de cilinder van buiten te zien."
  ],
  note: "Dit model is nagebouwd naar Brown's beschrijving en tekening. Brown toont alleen het frame, het rondsel en de stang. De wippende cilinder, de staanders, het lager en het voetstuk, en alle maten en aantallen tanden zijn verzonnen. Hoe de twee flenzen in de groef zitten is onze gok: de grote loopt tegen de buitenwand en de kleine tegen de binnenwand. Het rondsel wordt voor jou op een vaste snelheid gedraaid. In een echte machine doet de stoom het duwen.",
  values: { " turns": " omwentelingen" },
  text: "C. Parsons' octrooi-inrichting om heen-en-weergaande beweging om te zetten in draaiende beweging: een eindeloze tandheugel met groeven aan zijn zijkant, die ingrijpt op een rondsel met twee concentrische flenzen van verschillende diameter. Een vervanging van de kruk in machines met oscillerende cilinders."
});
