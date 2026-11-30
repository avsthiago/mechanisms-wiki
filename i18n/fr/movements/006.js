M507.tr(6, {
  title: "Secteur oscillant et courroies croisées",
  lede: "Un levier fait basculer une demi-roue de haut en bas. Une courroie attachée à la demi-roue fait tourner deux poulies en dessous, d’abord dans un sens, puis dans l’autre. Les poulies tournent plus loin que le levier.",
  alt: "Une barre horizontale avec un bouton à chaque bout, fixée à une demi-roue qui pend sous son pivot. Deux brins de courroie quittent la demi-roue, se croisent et descendent vers deux poulies à rayons. La courroie passe autour de chaque poulie et le long du bas de l’une à l’autre.",
  parts: {
    lever: { name: "Levier et demi-roue", note: "Une barre avec un bouton à chaque bout, fixée à une demi-roue appelée secteur. Ils basculent ensemble sur un même pivot." },
    belt: { name: "Courroie", note: "Une seule bande dont les deux bouts sont attachés à la demi-roue. Elle se croise, fait le tour des deux poulies et passe le long du bas entre elles." },
    pulleys: { name: "Poulies", note: "Deux roues à rayons de même taille. Regarde le rayon rouge de chacune : elles tournent toujours dans le même sens." }
  },
  controls: { swing: { label: "Amplitude du levier", presets: { "10": "10°", "25": "25°", "40": "40°" } } },
  speed: { label: "Vitesse d’oscillation", unit: " par minute" },
  readouts: { lev: "Levier", pul: "Poulies" },
  how: [
    "Pousse un bouton vers le bas et la demi-roue bascule. Un bout de la courroie s’enroule sur son bord et l’autre se déroule. Les deux poulies tournent. Fais osciller le levier en sens inverse et elles tournent en sens inverse.",
    "La courroie est une seule bande, donc chacune de ses parties avance de la même distance. La demi-roue est plus grande que les poulies. Quand le levier bascule un peu, les poulies tournent donc plus loin. Les deux poulies sont du même côté de la boucle de courroie, donc elles tournent dans le même sens.",
    "La courroie n’est jamais lâche. Ce qu’un bout laisse partir, l’autre l’enroule, donc la boucle garde la même longueur. Essaie 10°, puis 40°, et regarde les rayons rouges tourner plus loin que le levier."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne dit pas comment la courroie est fixée. Ici, c’est une seule bande dont les deux bouts sont attachés à la demi-roue près du levier, et elle adhère à chaque poulie sans glisser. Dans une vraie machine, elle pourrait aussi être clouée sur le bord de chaque poulie. Les tailles, la planche de fond et les arbres sont inventés.",
  text: "En donnant un mouvement de va-et-vient au levier fixé au secteur semi-circulaire, la courroie attachée à ce secteur communique aux deux poulies du dessous un mouvement de rotation alternatif."
});
