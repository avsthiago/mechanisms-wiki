M507.tr(225, {
  title: "Roue à rochet et cliquet oscillant",
  lede: "Un grand montant bascule d’avant en arrière sur une cheville à son pied. Une longue barre pend à son sommet et repose sur une roue dentée. Chaque fois que le montant bascule en arrière, la barre fait tourner la roue un peu, et le balancement devient une rotation dans un seul sens.",
  alt: "Une roue dentée avec des dents en pente à gauche. À droite, un montant droit repose sur une cheville dans un petit bloc au sol. Une longue barre légèrement courbe est articulée au sommet du montant et s’étend à gauche au-dessus de la roue. Son bout pointu repose dans un creux entre deux dents en haut de la roue.",
  parts: {
    wheel: { name: "Roue à rochet", note: "Une roue avec des dents en pente, appelée rochet. Elle est entraînée d’un cran à la fois. Regarde la marque rouge sur sa face." },
    post: { name: "Montant oscillant", note: "Un bras droit qui tourne sur une cheville à son pied. Il bascule d’avant en arrière et porte la barre à son sommet." },
    pawl: { name: "Cliquet", note: "La longue barre articulée au sommet du montant, appelée cliquet. Son bout pointu accroche une dent et l’entraîne. Regarde la pointe." }
  },
  controls: { swing: { label: "Basculement du montant", unit: "°", presets: { 3: "Petit", 8: "Moyen", 13: "Grand" } } },
  speed: { label: "Basculements", unit: " par min" },
  readouts: { post: "Montant", wheel: "Roue", teeth: "Avancée" },
  how: [
    "Le montant tourne sur une cheville à son pied et bascule d’avant en arrière. La longue barre, appelée cliquet, est articulée à son sommet. Son propre poids garde son bout pointu appuyé sur les dents de la roue.",
    "Quand le montant bascule vers la roue, la pointe glisse sur la longue pente d’une dent. Elle passe le sommet et tombe dans le creux suivant. Quand le montant bascule en arrière, la pointe accroche le côté raide de cette dent et entraîne la roue avec elle. La roue ne tourne donc que dans un sens, par crans.",
    "Essaie Petit. La pointe glisse sur la pente et revient dans le même creux, et la roue ne bouge pas. Puis essaie Moyen, puis Grand, et compte les dents dont la roue avance à chaque basculement."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne montre pas ce qui fait basculer le montant ; ici, il bascule donc tout seul. Le support derrière la roue, le sol, les dimensions et le nombre de dents ont été inventés. Une vraie roue demanderait un second cliquet ou un peu de frottement sur son arbre pour ne pas reculer. Ici, elle reste simplement là où le cliquet la laisse.",
  values: { " tooth": " dent", " teeth": " dents" },
  text: "Mouvement circulaire intermittent de la roue à rochet à partir du mouvement vibratoire du bras portant un cliquet."
});
