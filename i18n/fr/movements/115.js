M507.tr(115, {
  title: "Deux pignons et une crémaillère double",
  lede: "Deux petits engrenages égaux, appelés pignons, sont placés l’un au-dessus de l’autre, leurs dents engrenées. Un cadre avec des dents sur ses bords haut et bas les entoure. Quand les pignons tournent, les deux bords du cadre sont poussés dans le même sens, donc le cadre glisse régulièrement.",
  alt: "Deux engrenages l’un au-dessus de l’autre, engrenés ensemble, dans un cadre ovale. Le cadre a des dents le long de ses bords intérieurs haut et bas, et chaque engrenage s’engrène avec l’un d’eux. L’engrenage du haut oscille en va-et-vient, et une bande rouge marque chaque engrenage.",
  parts: {
    pin: { name: "Deux pignons", note: "Deux engrenages de même taille, engrenés ensemble, donc ils tournent en sens opposés. Regarde les bandes rouges." },
    rack: { name: "Crémaillère double", note: "Un cadre avec une rangée de dents sur son bord haut et une autre sur son bord bas. Chaque rangée s’engrène avec un pignon, et tout le cadre glisse sur le côté." }
  },
  controls: { swing: { label: "De combien les pignons tournent", unit: " tours", presets: { "0.1": "Peu", "0.15": "Moyen", "0.25": "Beaucoup" } } },
  readouts: { turns: "Pignon", trav: "Crémaillère" },
  values: { " turns": " tours" },
  how: [
    "Le pignon du haut oscille en va-et-vient. Ses dents poussent les dents du pignon du bas, donc celui-ci tourne en sens inverse. Chaque pignon pousse sur sa propre rangée de dents du cadre.",
    "Le haut d’un pignon et le bas de l’autre vont dans la même direction. Donc les deux rangées de dents sont poussées dans le même sens, avec une force égale et une vitesse égale. Le cadre reste droit et ne se tord pas. Les bandes rouges montrent que les pignons tournent en sens opposés, et le signe moins dans la valeur affichée veut dire la gauche.",
    "Essaie Peu, puis Moyen, puis Beaucoup. Un tour plus grand des pignons emporte le cadre plus loin, en ligne droite. Regarde le cadre et les valeurs affichées."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown montre les engrenages, le cadre ovale et de courts bouts de tige. Le montant arrière, les guides des bouts de tige, le socle, les dimensions et le nombre de dents sont inventés. Le cadre a des bouts de tige pour pouvoir être guidé. Les pignons et le cadre oscillent en va-et-vient au lieu de tourner sans fin, et le choix de leur amplitude a été ajouté.",
  text: "La rotation des roues dentées produit un mouvement rectiligne de la crémaillère double et donne une force et une vitesse égales de chaque côté, les deux roues étant de même taille."
});
