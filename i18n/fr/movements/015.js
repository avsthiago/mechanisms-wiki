M507.tr(15, {
  title: "Poulies de White",
  lede: "Deux moufles, chacune avec une roue taillée de trois gorges de tailles différentes. Une seule corde va et vient entre elles, donc six cordes se partagent la charge. Les gorges sont calculées pour que chaque roue tourne d’une seule pièce et que la corde ne frotte jamais.",
  alt: "Deux moufles, l’une suspendue à une poutre et l’autre portant une charge. Chacune contient une roue à trois gorges de tailles décroissantes. Une seule corde va et vient entre les gorges et descend jusqu’à un petit treuil.",
  parts: {
    upper: { name: "Moufle du haut", note: "Elle pend à la poutre et ne bouge pas. Le bout de la corde est attaché en bas de celle-ci." },
    lower: { name: "Moufle du bas", note: "Elle porte la charge et monte avec elle." },
    sheaves: { name: "Roues à gorges", note: "Chaque roue a trois gorges. Celle du bas a les tailles 1, 3 et 5, celle du haut 2, 4 et 6. La bande foncée montre qu’elles tournent." },
    rope: { name: "Corde", note: "Une seule longue corde, du bout attaché jusqu’au treuil. Chaque partie a une marque rouge : plus elle est près du treuil, plus elle va vite." },
    weight: { name: "Charge", note: "100 kg, partagés entre les six cordes qui tiennent la moufle du bas." },
    winch: { name: "Treuil", note: "Il enroule la corde. Il fait le travail d’une main qui tire." }
  },
  controls: { k: { label: "Chaque moufle a", options: { solid: "Une roue à gorges", loose: "Des poulies folles" } } },
  readouts: { r: "Corde tirée", l: "Charge montée" },
  how: [
    "Compte les cordes entre les deux moufles. Il y en a six, et les six tiennent la moufle du bas. Le treuil n’a donc à tirer qu’un sixième de la charge.",
    "Maintenant, soulève la charge un peu, disons de 1 cm. Chaque corde entre les moufles doit raccourcir de 1 cm. Pars du bout attaché. La première corde a besoin de 1 cm, donc 1 cm de corde passe autour de la première gorge du bas. La corde suivante a aussi besoin de son propre 1 cm, donc 2 cm passent sur la première gorge du haut. Puis 3, 4, 5 et 6 cm. C’est pourquoi le treuil enroule 6 cm.",
    "Une gorge deux fois plus grande porte deux fois plus de corde en un tour. Des gorges de tailles 1, 3 et 5 en bas, et 2, 4 et 6 en haut, permettent donc à chaque roue de tourner d’une seule pièce sans frotter. Essaie les poulies folles : elles ont toutes la même taille, donc chacune doit tourner à sa propre vitesse."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown donne la puissance comme 1 pour 7. En comptant les cordes de son dessin, six tiennent la moufle du bas, ce qui donne 1 pour 6, et c’est ce que montre le modèle. Brown laisse pendre le bout de la corde ; un petit treuil a été ajouté pour la tirer. La charge, les tailles et l’endroit où le bout de la corde est attaché sont inventés. De vraies roues frottent encore un peu sur leurs axes.",
  text: "Représente ce qu’on appelle les poulies de White, qui peuvent être faites de poulies folles séparées, ou bien d’une série de gorges peut être taillée dans un bloc plein, les diamètres étant faits proportionnels à la vitesse de la corde ; c’est-à-dire 1, 3 et 5 pour une moufle, et 2, 4 et 6 pour l’autre. Puissance comme 1 est à 7."
});
