M507.tr(163, {
  title: "Régulateur de roue hydraulique à courroie",
  lede: "Deux lourdes boules tournent sur un arbre vertical. Quand l’arbre accélère, les boules s’écartent et font glisser une courroie sur une poulie plus basse. Quand il ralentit, la courroie passe sur une poulie plus haute. Un tambour sur l’arbre de la vanne est tourné dans un sens, laissé immobile, ou tourné dans l’autre sens, pour fermer ou ouvrir la vanne d’eau.",
  alt: "Une broche verticale avec deux grosses boules rondes sur des bras articulés, formant un losange. Un manchon glisse sur la broche en dessous. Un collier sous le manchon est relié à un levier coudé. Le long bras du levier part vers la droite et tient une tige qui se termine par une fourche sur une courroie. Trois poulies sont sur la broche sous une table. La courroie va d’elles à un haut tambour sur un second arbre vertical.",
  parts: {
    drive: { name: "Broche, bras et poulies fixes", note: "La machine fait tourner la broche. Les bras y sont articulés. Les poulies du haut et du bas y sont fixées, donc elles tournent toujours avec elle." },
    balls: { name: "Boules", note: "Elles sont lancées vers l’extérieur quand la broche tourne. Regarde jusqu’où elles s’écartent quand tu changes la vitesse." },
    lever: { name: "Manchon, collier et levier coudé", note: "Le manchon monte quand les boules s’écartent. Le collier en dessous ne tourne pas. Il soulève un bout du levier coudé, et l’autre bout descend." },
    loose: { name: "Poulie folle", note: "La poulie du milieu tourne librement sur la broche. Quand la courroie est dessus, elle tourne seule et rien n’est entraîné." },
    belt: { name: "Courroie et fourche", note: "La courroie transmet la rotation à l’arbre de la vanne. La fourche, suspendue au levier, fait glisser la courroie vers le haut ou le bas des poulies." },
    out: { name: "Arbre de la vanne", note: "Un haut tambour sur un arbre vertical. Il tourne dans un sens, s’arrête ou tourne dans l’autre sens. Il actionnerait la vanne d’eau." }
  },
  speed: { label: "Vitesse de la machine", unit: " tr/min" },
  readouts: { ang: "Boules écartées", g: "Arbre de la vanne" },
  how: [
    "Les boules pendent à des bras sur la broche. Quand la broche tourne, les boules sont lancées vers l’extérieur. Plus elle tourne vite, plus elles s’écartent, et plus le manchon glisse haut sur la broche.",
    "Un collier sous le manchon soulève un bout d’un levier coudé. L’autre bout descend et pousse la courroie vers la poulie du bas. La courroie fait alors tourner l’arbre de la vanne dans un sens. La poulie du milieu est folle, donc la courroie sur elle n’entraîne rien. Sur la poulie du haut, la courroie est croisée, donc l’arbre de la vanne tourne dans l’autre sens.",
    "Un petit changement de vitesse suffit, donc fais-la glisser lentement de basse à haute. Regarde les boules, puis la courroie, puis l’arbre de la vanne. Un signe moins veut dire que l’arbre de la vanne tourne dans l’autre sens. Mets en pause pour voir les boules redescendre."
  ],
  note: "Ce modèle est reconstruit d’après le dessin et la description de Brown. Les dimensions, la table et le bâti, les paliers, les butées qui limitent les bras, la largeur des poulies et tout l’arbre de la vanne ont été inventés. Brown ne dessine pas l’autre bout de la courroie, donc un tambour a été ajouté. La courroie est dessinée croisée quand elle est sur la poulie du haut, pour que l’arbre de la vanne s’inverse. Les poids des boules et du manchon ont été choisis pour que la courroie repose sur la poulie folle à une vitesse moyenne. La vanne et ses engrenages sont laissés de côté.",
  values: { " rpm": " tr/min" },
  text: "Un autre agencement pour un régulateur de roue hydraulique. Ici le régulateur commande la vanne ou martelière au moyen du levier coudé, qui agit sur la courroie ou sangle de la manière suivante :— La courroie marche sur l’une de trois poulies, dont celle du milieu est folle sur la broche du régulateur et celles du haut et du bas sont fixes. Quand le régulateur tourne à la bonne vitesse, la courroie est sur la poulie folle, comme montré ; mais quand la vitesse augmente, la courroie est jetée sur la poulie du bas, et ainsi amenée à agir sur un engrenage approprié pour lever la vanne ou martelière et diminuer l’arrivée d’eau. Une réduction de la vitesse du régulateur amène la courroie sur la poulie du haut, qui agit sur un engrenage produisant un effet contraire sur la vanne ou martelière."
});
