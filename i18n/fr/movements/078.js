M507.tr(78, {
  title: "Levier à deux cliquets, seconde forme",
  lede: "Une poignée au sommet d’un support balance de haut en bas. Deux bras à crochet pendent d’elle et tirent sur les dents d’une roue. L’un tire quand la poignée descend, l’autre quand elle remonte, donc la roue tourne toujours dans le même sens.",
  alt: "Un support en forme de lettre A tient une grande roue à dents inclinées. Un court levier balance sur une cheville au sommet du support, avec une longue poignée à droite. Deux bras à crochet pendent aux extrémités du levier et attrapent les dents, l’un sur le côté gauche de la roue et l’autre près du haut.",
  parts: {
    lever: { name: "Levier et poignée", note: "Il balance sur une cheville au sommet du support. Quand la poignée descend, l’extrémité gauche du levier monte." },
    wheel: { name: "Roue à rochet", note: "Une roue à dents inclinées, appelée rochet. Regarde la bande rouge pour voir qu’elle ne tourne que dans un sens." },
    pawl: { name: "Cliquets", note: "Deux bras à crochet, appelés cliquets. Chacun tire une dent à une course et glisse en arrière sur les dents à la suivante. Celui qui tire devient rouge." }
  },
  controls: { swing: { label: "Débattement de la poignée", presets: { "30": "Petit", "55": "Large" } } },
  speed: { label: "Vitesse de balancement", unit: " par min" },
  readouts: { lev: "Poignée", turns: "Roue" },
  how: [
    "Pousse la poignée vers le bas et le levier bascule sur sa cheville. Son extrémité gauche monte, et l’extrémité droite près de la cheville descend. Soulève la poignée et c’est l’inverse qui se produit.",
    "Chaque extrémité du levier porte un bras à crochet, appelé cliquet. Son crochet se place derrière une dent. Le cliquet de gauche tire une dent vers le haut le long du côté gauche quand la poignée descend. Le cliquet du haut tire une dent à travers le haut quand la poignée remonte. Les deux tractions font tourner la roue dans le même sens. Pendant qu’un cliquet tire, l’autre glisse en arrière sur les dents inclinées et s’enclenche dans un nouveau creux.",
    "Le cliquet qui tire devient rouge. Le cliquet de gauche pend presque tout droit, donc il tire plus loin que celui du haut. Essaie Petit. Le cliquet du haut ne glisse jamais assez loin en arrière pour attraper une dent, donc la roue attend pendant la course montante. Puis essaie Large et regarde les deux cliquets se partager le travail."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown montre un côté du support. Un second côté derrière la roue et une base ont été ajoutés pour tenir l’arbre. La roue a été faite large pour que les deux cliquets puissent se placer côte à côte et se croiser. La forme des crochets, le nombre de dents et toutes les tailles ont été inventés. Dans une vraie machine, un léger ressort tiendrait chaque crochet contre les dents.",
  values: { " turns": " tours" },
  text: "Une modification du n° 77."
});
