M507.tr(21, {
  title: "Deux poulies, cordes attachées à la charge",
  lede: "Deux cordes sont attachées à la charge, et les deux aident à la soulever. La poulie du bas pend à la corde du haut, donc cette corde tire deux fois plus fort que le treuil. Ensemble, elles soulèvent 3 fois la force exercée sur le treuil.",
  alt: "Deux poulies pendent l’une sous l’autre à une poutre. Deux cordes montent d’une charge plate, chacune passant sur une poulie. La corde du bas descend jusqu’à un petit treuil au sol.",
  parts: {
    top: { name: "Poulie du haut", note: "Elle pend à la poutre et reste en place. Elle ne fait que renvoyer la corde du haut." },
    hanging: { name: "Poulie suspendue", note: "Elle pend à la corde du haut. Elle descend pendant que la charge monte, aussi vite." },
    rope: { name: "Cordes", note: "Deux cordes, chacune attachée à la charge. Utilise la commande pour mettre des marques rouges sur l’une d’elles et regarde à quelle vitesse elle va." },
    weight: { name: "Charge", note: "Les deux cordes la soulèvent à la fois." },
    winch: { name: "Treuil", note: "Il enroule la corde du bas. Il fait le travail d’une main qui tire." }
  },
  controls: { k: { label: "Marques rouges sur", options: { "0": "Corde du haut", "1": "Corde du bas" } } },
  readouts: { t: "Corde marquée", r: "Enroulé", l: "Charge montée" },
  how: [
    "Chaque corde est attachée à la charge par un bout. Elle monte sur une poulie et redescend. La corde du bas va au treuil. La corde du haut tient la poulie suspendue.",
    "La corde du bas tire sur sa poulie deux fois, une de chaque côté. La corde du haut, qui tient cette poulie, tire donc deux fois plus fort que le treuil. Les deux cordes soulèvent la charge : une part pour la corde du bas et deux pour celle du haut. Cela fait 3 fois la force du treuil.",
    "Regarde maintenant la poulie suspendue. Quand la charge monte, la poulie descend à sa rencontre, aussi vite. Le treuil enroule 3 fois plus loin que la charge ne monte. Marque la corde du haut, puis celle du bas : la corde du bas tire deux fois moins fort mais va deux fois plus vite."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown laisse le bout de la corde libre ; le treuil a été ajouté pour la tirer. Sa règle pour ces figures double la puissance pour chaque poulie mobile, ce qui donnerait 2 ici. Mais ses cordes sont attachées à la charge, donc chacune la soulève aussi directement. En comptant les tractions du dessin, on trouve 3, et c’est ce que montre le modèle. La charge et les tailles sont inventées. De vraies poulies frottent un peu, donc un vrai montage demande un peu plus de force.",
  text: "Ce sont différentes dispositions de poulies. La règle suivante s’applique à ces poulies :—Dans un système de poulies où chaque poulie est embrassée par une corde attachée à un bout à un point fixe et à l’autre au centre de la poulie mobile, l’effet de l’ensemble sera égal au nombre 2, multiplié par lui-même autant de fois qu’il y a de poulies mobiles dans le système."
});
