M507.tr(277, {
  title: "Rochet du barillet de revolver",
  lede: "Armer le chien de ce revolver fait aussi tourner son barillet. Un petit doigt du chien, appelé cliquet, pousse un rochet au dos du barillet. Chaque fois qu’on tire le chien en arrière, la chambre suivante tourne jusqu’en haut, prête à tirer.",
  alt: "À gauche, le dos d’un gros barillet rond vu de côté, avec une couronne de dents de scie sur sa face arrière. À droite, un chien qui pivote sur une cheville. Un mince doigt pend d’une cheville située en bas du chien et monte jusqu’aux dents. Un mince ressort fixé à un bloc au-dessus presse le doigt contre les dents.",
  parts: {
    hammer: { name: "Chien", note: "Il bascule en arrière sur sa cheville quand tu le tires avec le pouce. Le petit trou sombre montre qu’il tourne." },
    hand: { name: "Cliquet", note: "Un mince doigt qui pousse, appelé cliquet, monté sur une cheville en bas du chien. Quand le chien recule, il monte et pousse une dent. Regarde sa pointe." },
    spring: { name: "Ressort", note: "Un mince ressort à lame fixé en haut. Il garde le doigt pressé contre les dents." },
    ratchet: { name: "Rochet", note: "Six dents de scie au dos du barillet, une par chambre. Chaque dent a un côté raide que le doigt pousse." },
    cyl: { name: "Barillet", note: "Il contient six coups. Le bout rouge de la chambre montre de combien il a tourné." }
  },
  controls: { cock: { label: "Chien tiré en arrière", presets: { "0": "Abattu", "50": "À moitié", "100": "À fond" } } },
  readouts: { ch: "Chambre du haut", turn: "Tourné" },
  speed: { label: "Coups par minute" },
  how: [
    "Tire le chien en arrière et il bascule sur sa cheville. En bas du chien, une cheville porte un mince doigt. Quand le chien recule, cette cheville monte, et le doigt monte avec elle.",
    "Un ressort presse la pointe du doigt contre les dents de scie au dos du barillet. En montant, la pointe rencontre le côté raide d’une dent et la pousse, donc le barillet tourne d’un sixième de tour. Quand le chien retombe, le doigt redescend en glissant sur le côté en pente de la dent suivante et tombe derrière elle, prêt pour le coup suivant.",
    "Mets en pause, puis déplace lentement le curseur du chien, de abattu jusqu’à tout en arrière. Regarde le doigt soulever la dent. Puis ramène-le à abattu et regarde le doigt glisser par-dessus une dent pendant que le barillet reste immobile."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La plaque du bâti, le socle, le bloc qui tient le ressort et le palier avant du barillet sont inventés. Le contour du chien est calqué sur le dessin. Dans un vrai revolver, un arrêt bloque le barillet après chaque tour et un grand ressort lance le chien en avant ; les deux sont omis, et ici le barillet reste simplement là où le doigt le laisse. Ici, le bout du ressort est fixé en un point du doigt ; dans une vraie arme, il y glisse un peu. La détente et la biellette au bas du chien sont omises aussi.",
  values: {},
  text: "Invention du colonel Colt pour obtenir le mouvement du barillet d’une arme à feu à répétition par l’action d’armer le chien. Quand on tire le chien en arrière pour l’armer, le cliquet a, fixé à la noix, agit sur le rochet b, au dos du barillet. Le cliquet est maintenu contre le rochet par un ressort c."
});
