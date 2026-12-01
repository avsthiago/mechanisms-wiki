M507.tr(478, {
  title: "Purgeur de vapeur à dilatation",
  lede: "Un purgeur qui laisse sortir l’eau d’un tuyau de vapeur mais garde la vapeur. Il fonctionne parce qu’un tuyau de métal s’allonge un peu quand il est chaud. La vapeur fait pousser au tuyau son bout contre une soupape et la ferme.",
  alt: "Un long tuyau tenu à son bout gauche sur un bloc, qui entre dans une boule creuse ouverte en son milieu. À l’intérieur de la boule, le tuyau se termine face à face avec un plongeur qui arrive de la droite. Un levier coudé lesté presse le plongeur vers le tuyau. Un tuyau descend du bas de la boule.",
  parts: {
    pipe: { name: "Long tuyau", note: "Il amène l’eau et la vapeur. Il est serré à gauche, donc quand il s’allonge, il ne peut que s’allonger vers la droite. Regarde la bande rouge près de son bout." },
    ball: { name: "Boule creuse", note: "Ouverte pour que tu voies l’intérieur. Le tuyau glisse dans un anneau serré sur son côté gauche, et l’eau sort par le tuyau du bas." },
    plunger: { name: "Plongeur", note: "La soupape. Il glisse dans un anneau serré à droite et son bout plat peut fermer le bout du long tuyau." },
    lever: { name: "Levier lesté", note: "Un levier coudé avec un poids sur un bras. Le poids fait basculer l’autre bras vers la boule, ce qui pousse le plongeur vers le tuyau." },
    screw: { name: "Vis d’arrêt", note: "Elle traverse le levier et butte sur un montant. Elle règle jusqu’où le plongeur peut s’approcher du tuyau." }
  },
  controls: { screw: { label: "Vis d’arrêt", options: { out: "Sortie", mid: "Milieu", in: "Rentrée" } } },
  speed: false,
  readouts: { d: "Allongement du tuyau", g: "Jeu" },
  closed: "Boule",
  how: [
    "L’eau s’accumule au bout du long tuyau. Tant que le plongeur reste un peu à l’écart du bout du tuyau, l’eau s’écoule par l’intervalle, entre dans la boule et repart par le tuyau du bas. Puis la vapeur la suit.",
    "La vapeur est plus chaude que l’eau, donc le tuyau se réchauffe et s’allonge. Il est serré à gauche, donc son bout droit avance vers le plongeur jusqu’à se fermer contre lui. La vapeur est maintenant piégée. Quand plus d’eau s’accumule dans le tuyau, il refroidit, raccourcit, et l’intervalle s’ouvre de nouveau. Le levier lesté laisse le plongeur reculer si le tuyau s’allonge encore.",
    "Tourne la vis d’arrêt vers l’intérieur ou l’extérieur. Rentrée, le plongeur reste plus loin, donc le tuyau s’ouvre après seulement un peu de refroidissement. Sortie, le tuyau doit refroidir bien davantage et retenir plus d’eau. Choisis Fermée pour voir le purgeur comme il est vu de l’extérieur."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La moitié avant de la boule et du tuyau est coupée pour que l’intérieur se voie. Un vrai tuyau ne s’allonge que d’environ un millimètre, trop peu pour se voir, donc l’allongement est rendu beaucoup plus grand ; les indications donnent des valeurs réelles vraisemblables. Les durées et les dimensions sont inventées. Les points montrent l’eau et la vapeur.",
  values: { " mm": " mm" },
  text: "Un autre purgeur de vapeur (brevet Ray). La soupape, a, se ferme et s’ouvre par la dilatation et la contraction longitudinales du tuyau d’évacuation, A, qui se termine au milieu d’une sphère creuse attachée, C. Une partie du tuyau est solidement fixée à un support fixe, B. La soupape se compose d’un plongeur qui travaille dans un presse-étoupe de la sphère, en face de l’extrémité du tuyau, et il est pressé vers l’extrémité du tuyau par un levier coudé chargé, D, aussi loin que le permettent une vis d’arrêt, b, et une butée, c. Quand le tuyau est rempli d’eau, sa longueur est tellement réduite que la soupape reste ouverte ; mais quand il est rempli de vapeur, il est dilaté de façon que la soupape le ferme. La vis b sert à régler l’action de la soupape."
});
