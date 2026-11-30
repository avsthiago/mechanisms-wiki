M507.tr(466, {
  title: "Presse hydraulique",
  lede: "Une petite pompe à main pousse l’eau sous un large et lourd plongeur appelé piston plongeur. Le piston plongeur monte et presse une balle contre le haut du bâti. Une poussée légère sur le levier de la pompe devient une énorme poussée sur la balle.",
  alt: "Une presse coupée en deux. À gauche, un large piston plongeur repose dans un épais cylindre plein d’eau et soulève un plateau qui presse une balle sous une lourde traverse supérieure. À droite, une pompe à main se tient dans un réservoir d’eau, avec un tuyau qui va jusqu’au fond du cylindre de la presse.",
  parts: {
    pump: { name: "Levier et plongeur de la pompe", note: "Le levier déplace un mince plongeur de haut en bas dans la pompe. Chaque poussée vers le bas envoie un peu d’eau vers la presse." },
    ram: { name: "Piston plongeur et plateau", note: "Un large plongeur plein avec un plateau dessus. L’eau pousse dessous, et il soulève la balle." },
    valve: { name: "Soupapes", note: "Deux petites billes qui ne laissent passer l’eau que dans un sens. Regarde-les se soulever à tour de rôle : la basse quand le plongeur monte, celle du tuyau quand il descend." },
    frame: { name: "Cylindres et bâti", note: "Le cylindre de la presse, les colonnes et la traverse supérieure, et le corps de la pompe. Ils restent immobiles et encaissent la poussée." },
    bale: { name: "Balle", note: "Du tissu ou du coton pressé à plat entre le plateau et la traverse supérieure." }
  },
  controls: { rd: { label: "Largeur du piston plongeur", presets: { "24": "Petite", "36": "Comme dans le dessin", "60": "Grande" } } },
  closed: "Cylindres",
  readouts: { gn: "Poussée obtenue", nk: "Coups", up: "Piston plongeur monté" },
  how: [
    "Regarde la pompe. Quand le plongeur monte, la bille du bas se soulève et l’eau monte du réservoir. Quand il descend, cette bille se ferme, la bille du tuyau se soulève, et l’eau est poussée le long du tuyau sous le piston plongeur.",
    "L’eau ne peut pas être comprimée, et elle presse avec la même force sur chaque bout de surface qu’elle touche. Le piston plongeur a beaucoup plus de surface que le plongeur, donc il reçoit une poussée bien plus grande. L’exemple de Brown : un piston plongeur 30 fois plus large que le plongeur a une surface 900 fois plus grande, et pousse 900 fois plus fort. Le prix à payer est la distance. Le piston plongeur ne monte que d’un tout petit peu à chaque coup.",
    "Essaie un petit piston plongeur, puis un grand. Regarde de combien le grand pousse plus fort, et combien de coups de plus il lui faut pour monter de la même distance. Choisis Fermés pour voir la presse comme elle est vue de l’extérieur."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La presse et la pompe sont coupées en deux. L’eau est montrée en bleu pâle, et les points mobiles montrent son écoulement. Le guide du haut du plongeur est laissé de côté. Quand la balle est complètement pressée, un robinet sur le tuyau s’ouvre et laisse l’eau retourner dans le réservoir pour que le piston plongeur redescende ; Brown ne montre pas ce robinet. Toutes les dimensions sont inventées, et la poussée est calculée d’après les surfaces seules, sans frottement dans les pièces.",
  values: { "Letting down": "Descente", " cm": " cm" },
  text: "Presse hydraulique. L’eau refoulée par la pompe à travers le petit tuyau dans le cylindre du piston plongeur et sous le piston plongeur plein presse celui-ci vers le haut. La force obtenue est proportionnelle aux surfaces relatives, ou aux carrés des diamètres, du plongeur de la pompe et du piston plongeur. Supposons, par exemple, que le plongeur de la pompe ait un pouce de diamètre et le piston plongeur trente pouces : la pression vers le haut reçue par le piston plongeur serait 900 fois la pression vers le bas du plongeur."
});
