M507.tr(400, {
  title: "Avance à quatre mouvements",
  lede: "Ce mécanisme fait avancer le tissu sous l’aiguille d’une machine à coudre, un point à la fois. Un petit patin à dents monte, pousse vers l’avant, redescend et revient en arrière. Son chemin a la forme d’une boîte, tracée en rouge pendant qu’il avance.",
  alt: "Une longue barre fourchue est posée à plat au-dessus d’un arbre qui tourne et porte une came. Une seconde barre, dans la fourche, pivote à son extrémité gauche et dépasse à droite avec de petites dents sur le dessus. Un ressort à boudin est placé à l’extrémité gauche de la barre fourchue. Au-dessus des dents, une bande de tissu repose sur une table transparente.",
  parts: {
    cam: { name: "Came", note: "Elle tourne avec l’arbre. Une partie surélevée de son bord soulève la barre d’avance. La face inclinée de son côté droit pousse la barre fourchue vers l’avant." },
    fork: { name: "Barre fourchue", note: "Elle coulisse vers la gauche et vers la droite dans deux guides. La came la pousse vers la droite et le ressort la repousse." },
    feed: { name: "Barre d’avance", note: "Elle pivote dans la fourche, donc elle coulisse avec elle et peut aussi basculer vers le haut. Elle porte le patin à dents. Regarde la dent rouge." },
    spring: { name: "Ressort", note: "Il est comprimé quand la barre fourchue avance. Il repousse la barre en arrière." },
    cloth: { name: "Tissu", note: "Il repose sur la table. Les dents du patin le serrent par en dessous pendant qu’elles avancent." }
  },
  controls: { st: { label: "Longueur du point", options: { long: "Longue", short: "Courte" } } },
  speed: { label: "Vitesse de l’arbre" },
  readouts: { fed: "Tissu avancé", st: "Longueur du point" },
  how: [
    "Regarde la dent rouge. Elle monte, avance, descend et revient, puis attend. Ce sont les quatre mouvements. La ligne rouge montre son chemin en forme de boîte.",
    "L’arbre tourne la came. D’abord, une partie surélevée du bord de la came soulève la barre d’avance, et les dents sortent par la table et serrent le tissu. Ensuite, la face inclinée sur le côté de la came pousse la barre fourchue vers l’avant. La barre d’avance l’accompagne et fait avancer le tissu d’un point. Puis la partie surélevée passe, et la barre d’avance retombe sous son propre poids. Enfin, le ressort repousse la barre fourchue en arrière pendant que les dents sont sous le tissu.",
    "Un écrou sur la tige, près du ressort, arrête la barre fourchue à son retour. Essaie Longue, puis Courte. Avec Courte, la barre s’arrête plus tôt, la came la rencontre plus tard, et chaque point est plus court."
  ],
  note: "Ce modèle est reconstruit d’après la description et le dessin de Brown. Les deux guides de la barre fourchue, les paliers, le socle, la table et le tissu, l’écrou d’arrêt, ainsi que toutes les tailles et tous les temps ont été inventés. Le dessin de Brown ne montre la came que de face, donc sa forme exacte est une supposition de notre part : une partie surélevée sur son bord pour soulever, et une face inclinée sur son côté pour pousser.",
  text: "Avance à quatre mouvements (brevet de A. B. Wilson), employée sur les machines à coudre de Wheeler et Wilson, de Sloat et d’autres. La barre, A, est fourchue, et une seconde barre, B (portant l’éperon ou entraîneur), pivote dans ladite fourche. La barre, B, est soulevée par une saillie radiale de la came, C, en même temps que les deux barres sont portées vers l’avant. Un ressort produit la course de retour, et la barre, B, retombe sous l’effet de sa propre pesanteur."
});
