M507.tr(475, {
  title: "Éjecteur de cale",
  lede: "Une pompe sans pièces mobiles. Un jet rapide de vapeur souffle vers le haut dans une chambre ronde et entraîne l’eau avec lui. Il servait à vider l’eau sale du fond d’un navire.",
  alt: "Une chambre ronde renflée, ouverte en son milieu, avec un tuyau qui descend de son fond et un tuyau qui monte de son sommet. Un tuyau de vapeur entre par le côté, se courbe vers le haut et pointe dans le tuyau du haut.",
  parts: {
    chamber: { name: "Chambre", note: "La boîte renflée au milieu, ouverte pour que tu voies l’intérieur. Le jet, l’eau qui monte et l’eau qui sort se rencontrent tous ici." },
    suck: { name: "Tuyau d’aspiration", note: "Il plonge dans l’eau à pomper. L’eau y monte parce que le jet emporte l’air au-dessus d’elle." },
    out: { name: "Tuyau de refoulement", note: "Il emporte l’eau. Le jet pousse l’eau vers le haut à travers lui." },
    steam: { name: "Tuyau de vapeur", note: "Il amène la vapeur de la chaudière. Il se courbe vers le haut dans la chambre, pour que son bout étroit pointe droit dans le tuyau de refoulement." }
  },
  controls: { jet: { label: "Jet de", options: { steam: "Vapeur", air: "Air comprimé" } } },
  speed: false,
  readouts: { q: "Débit", v: "Remonté" },
  closed: "Tuyaux",
  how: [
    "La vapeur jaillit du bout étroit du tuyau coudé et file droit dans le tuyau de refoulement. Au début, la chambre est pleine d’air. Regarde l’eau monter dans le tuyau d’aspiration jusqu’à remplir la chambre.",
    "Un jet rapide entraîne avec lui l’air ou l’eau qui l’entoure. Donc le jet emporte l’air par le haut, et l’air qui presse sur l’eau à l’extérieur pousse l’eau dans le tuyau d’aspiration pour prendre sa place. Ensuite le jet entraîne l’eau dehors, et davantage d’eau suit en un flot régulier. La vapeur rencontre l’eau froide et redevient de l’eau, donc elle disparaît dans le flot.",
    "Essaie l’air comprimé à la place de la vapeur. Il soulève l’eau tout pareil, mais l’air ne se change pas en eau. Regarde ses bulles monter dans le tuyau de refoulement. Choisis Fermés pour voir les tuyaux comme ils sont vus de l’extérieur."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La moitié avant des tuyaux et de la chambre est coupée pour que l’intérieur se voie, comme dans la gravure. La longueur des tuyaux, les vitesses et les débits sont inventés. Les points montrent l’eau, la vapeur et l’air. L’eau réelle près du jet tourbillonne et se mélange ; ici, elle monte simplement le long de trajets lisses.",
  values: { " L/min": " L/min", " L": " L" },
  text: "Éjecteur de cale (brevet Brear) pour évacuer l’eau de cale des navires, ou pour élever et refouler l’eau dans diverses circonstances. D est une chambre à laquelle sont fixés un tuyau d’aspiration, B, et un tuyau de refoulement, C, et dans laquelle entre par un côté un tuyau de vapeur dont la buse est dirigée vers le tuyau de refoulement. Un jet de vapeur entrant par A chasse l’air de D et de C, produit un vide dans B, et fait monter l’eau par B, passer par D et C, en un flot régulier et constant. De l’air comprimé peut remplacer la vapeur."
});
