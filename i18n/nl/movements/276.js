M507.tr(276, {
  title: "Nok met constante breedte",
  lede: "Een nok met drie lobben draait op een as. Twee pennen op een stang raken hem aan, een aan elke kant. De nok is in elke richting even breed over zijn middelpunt, dus beide pennen blijven aanliggen en de stang schuift heen en weer.",
  alt: "Een nok met drie lobben op een as. Een horizontale stang erachter heeft aan elke kant van de nok een kleine pen, op dezelfde hoogte als de as. Als de nok draait, schuift de stang naar links en rechts.",
  parts: {
    cam: { name: "Nok", note: "Een afgeronde vorm met drie armen. Recht over het midden gemeten is hij in elke richting even breed." },
    bar: { name: "Stang", note: "Schuift horizontaal in twee geleiders. De as loopt door een sleuf erin." },
    face: { name: "Pennen", note: "Twee kleine pennen die aan de stang vastzitten, een aan elke kant van de nok. Kijk dat de nok geen van beide ooit loslaat." }
  },
  controls: { r: { label: "Lobben", options: { "20": "Ondiep", "33": "Zoals getekend", "42": "Diep" } } },
  readouts: { x: "Stang", s: "Slag" },
  how: [
    "De nok draait op een vaste as. De twee pennen op de stang staan altijd even ver uit elkaar. Recht over het midden van de nok gemeten, in elke richting, is de nok precies zo breed. Dus beide pennen blijven hem raken.",
    "Als een lob naar de ene pen wijst, raakt de andere pen de taille aan de overkant. De stang wordt naar de lob toe geduwd. De stang schuift drie keer heen en weer bij elke omwenteling van de nok.",
    "Probeer de drie diepten van de lobben. Diepere lobben laten de stang verder schuiven. De pennen raken de nok steeds."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De vorm is een omtrek met drie lobben die in elke richting even breed is over het midden, zodat de pennen hem precies kunnen raken. De pennen zijn klein zodat ze in de taillen passen. De sleuf voor de as, de achterplaat, de geleiders en de lengte van de stang zijn verzonnen. De keuzes voor de lobben veranderen hoe diep de lobben zijn.",
  values: { " mm": " mm" },
  text: "De continu draaiende beweging van de nok geeft een heen-en-weergaande rechtlijnige beweging aan de stang. De nok heeft in elke richting dezelfde middellijn, gemeten over haar middelpunt."
});
