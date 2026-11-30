M507.tr(334, {
  title: "Parallélogramme à crémaillère et secteur",
  lede: "Une rangée droite de dents, appelée crémaillère, est fixée à la tige de piston. Elle engrène avec une rangée courbe de dents sur le balancier. Quand le balancier oscille, il fait rouler la crémaillère droit vers le haut et vers le bas, sans aucun écart sur le côté.",
  alt: "Un balancier incliné sur une cheville à droite, avec une grande rangée courbe de dents à son bout gauche. Les dents engrènent avec une crémaillère droite dont le dos est pressé par un galet. Une chaîne sur un arc courbe au milieu du balancier tient une tige de pompe. Le bas de la crémaillère entre dans un cylindre transparent.",
  parts: {
    beam: { name: "Balancier", note: "Oscille sur une cheville près de son bout droit. Il porte le secteur denté et l’arc courbe." },
    segment: { name: "Secteur denté", note: "Une rangée courbe de dents, partie d’une grande roue centrée sur la cheville du balancier. Il fait rouler la crémaillère vers le haut et vers le bas." },
    rack: { name: "Crémaillère et tige de piston", note: "Une rangée droite de dents au sommet de la tige de piston. Regarde sa trace rouge : une ligne droite." },
    roller: { name: "Galet", note: "Tourne sur une cheville fixe derrière la crémaillère. Il appuie la crémaillère contre les dents du secteur." },
    chain: { name: "Chaîne et tige de pompe", note: "Une chaîne repose sur l’arc courbe et porte la tige de pompe. Elle s’enroule et se déroule sur l’arc quand le balancier oscille, donc la tige pend droit." }
  },
  controls: { swing: { label: "Débattement du balancier", presets: { 10: "Court", 20: "Habituel", 25: "Long" } } },
  readouts: { beam: "Balancier", rack: "Crémaillère", pump: "Tige de pompe" },
  closed: "Cylindre",
  how: [
    "Regarde la rangée courbe de dents sur le balancier. Elle roule le long de la crémaillère droite comme une roue sur un rail. La crémaillère, et la tige de piston en dessous, montent et descendent bien droit. Leur trace rouge est une ligne parfaite.",
    "Les dents poussent la crémaillère sur le côté autant que dans sa longueur. Un galet appuie sur le dos de la crémaillère et reçoit cette poussée, si bien que la crémaillère reste engrenée. L’arc courbe au milieu du balancier fait le même travail pour la tige de pompe, avec une chaîne qui s’enroule et se déroule sur lui.",
    "La tige de pompe pend plus près de la cheville du balancier que la crémaillère, donc elle parcourt un chemin plus court. Essaie un débattement court et un long, et compare la distance parcourue par chaque tige. Choisis Fermé pour voir le cylindre comme on le voit de l’extérieur."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown marque l’arc mais ne dit pas ce qui y est suspendu ; ici il porte une tige de pompe au bout d’une chaîne. Le cylindre, le sol, les pieds sous la traverse, le montant sous la cheville du balancier et la patte du galet ont été ajoutés. La taille des dents a été choisie pour convenir au dessin. Le dessin montre le balancier en haut de son débattement. Il est balancé régulièrement, comme le ferait la machine.",
  text: "Montre un parallélogramme utilisé dans certaines anciennes machines à balancier à simple effet. La tige de piston est formée d’une crémaillère droite qui engrène avec un secteur denté du balancier. Le dos de la crémaillère travaille contre un galet, A."
});
