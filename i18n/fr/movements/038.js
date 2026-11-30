M507.tr(38, {
  title: "Rotation en partie régulière, en partie variable",
  lede: "Deux roues dentées égales s’entraînent à la même vitesse pendant la plus grande partie d’un tour. Puis leurs dents s’arrêtent, et deux paires de bras dentés prennent le relais. Une paire fait se hâter la seconde roue et l’autre la fait traîner, pendant que la première roue continue de tourner régulièrement.",
  alt: "Deux roues dentées égales côte à côte sur une plaque debout, chacune avec une large part découpée. Dans chaque découpe, un court bras denté près du centre et un long bras denté qui va jusqu’à l’autre roue. La roue de gauche entraîne, et une bande rouge marque la roue de droite.",
  parts: {
    drive: { name: "Roue motrice", note: "Une roue dentée avec une part découpée, tournée à vitesse constante. Tant que ses dents rencontrent celles de l’autre roue, les deux tournent à la même vitesse." },
    driven: { name: "Roue entraînée", note: "La même roue, tournée d’un demi-tour. Regarde la bande rouge. Elle tourne régulièrement, puis se hâte, puis traîne." },
    fast: { name: "Paire rapide", note: "Un long bras denté de la roue motrice pousse un court bras de la roue entraînée. Un petit mouvement du long bras fait tourner le court bien loin." },
    slow: { name: "Paire lente", note: "Un court bras denté de la roue motrice pousse un long bras de la roue entraînée. Le court bras doit tourner bien loin pour faire osciller un peu le long." }
  },
  controls: { arms: { label: "Bras dentés", options: { drawn: "Comme sur le dessin", close: "Tailles plus proches" } } },
  readouts: { in: "Motrice", out: "Entraînée", mesh: "Engrenée" },
  how: [
    "La roue de gauche tourne régulièrement. Pendant la plus grande partie du tour, ses dents poussent celles de la roue de droite. Les roues ont la même taille, donc celle de droite tourne à la même vitesse, dans l’autre sens. Un signe moins dans l’affichage veut dire l’autre sens.",
    "Chaque roue a une part découpée, donc pendant un moment les grandes dents ne se rencontrent pas. Des bras dentés remplissent la découpe. D’abord un long bras à gauche pousse un court bras à droite. Le bout d’un long bras parcourt une grande distance, donc le court bras est lancé et la roue de droite se hâte. Plus tard un court bras à gauche pousse un long bras à droite, et la roue de droite traîne.",
    "La hâte et la lenteur s’annulent, donc les deux roues finissent quand même chaque tour ensemble. Essaie Comme sur le dessin, puis Tailles plus proches, et regarde de combien la vitesse de la roue entraînée change."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne montre que les deux roues découpées et les bras dentés entre leurs centres. La plaque, les tailles et le nombre de dents ont été inventés. Une dent ou deux manquent au bout de certaines rangées, pour que les dents ne se heurtent pas quand la vitesse change. Dans une vraie machine, ces changements de vitesse viendraient par chocs secs. Le choix des tailles de bras a été ajouté pour montrer ce qu’il change.",
  values: { "Fast pair": "Paire rapide", "Gear teeth": "Dents des roues", "Slow pair": "Paire lente" },
  text: "Un moyen de transformer le mouvement de rotation, par lequel la vitesse est rendue uniforme pendant une partie du tour et variable pendant une autre."
});
