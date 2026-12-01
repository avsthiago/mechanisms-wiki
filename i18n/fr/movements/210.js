M507.tr(210, {
  title: "Bras courbe à fente et barre verticale",
  lede: "Tourner un arbre fait osciller un bras en forme de crochet à fente courbe. Une cheville d’une barre verticale glisse dans la fente, donc la barre monte et descend. Sa vitesse change même si l’arbre tourne régulièrement.",
  alt: "Un bras plat en forme de crochet fixé sur un arbre rond, avec une fente courbe qui monte le long de son côté et passe sur son sommet. Derrière lui, une barre ronde verticale glisse dans deux guides, et une cheville rouge de la barre est dans la fente.",
  parts: {
    curved: { name: "Bras courbe", note: "Un bras plat en forme de crochet, fixé à l’arbre. Il a une fente courbe découpée à travers. L’arbre le fait tourner d’avant en arrière à vitesse constante." },
    bar: { name: "Barre verticale", note: "Une barre ronde tenue par deux guides, donc elle ne peut que glisser de haut en bas. Elle passe derrière le bras courbe." },
    pin: { name: "Cheville", note: "Fixée à la barre et tenue dans la fente. Regarde-la glisser le long de la fente pendant que le bras tourne." }
  },
  controls: { part: { label: "Partie de la fente utilisée", options: { top: "Bout droit", most: "Presque toute la fente", curve: "Partie courbe" } } },
  readouts: { a: "Bras courbe", b: "Barre" },
  how: [
    "L’arbre fait tourner le bras courbe dans un sens, puis en arrière, à vitesse constante. La cheville doit rester dans la fente, et les guides ne laissent la barre que monter et descendre. La fente entraîne donc la cheville, et la barre avec elle, vers le haut ou le bas.",
    "Là où la fente passe tout droit sur le haut, elle glisse surtout le long de la cheville. La barre bouge à peine. Là où la fente se courbe le long du côté, elle est raide, donc elle lève ou baisse la cheville vite. La même rotation régulière donne à la barre une vitesse qui change.",
    "Essaie Bout droit, puis Partie courbe, et compare la vitesse de la barre dans l’indication. Avec Presque toute la fente, tu vois la barre avancer doucement puis se presser à chaque balancement."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne montre pas ce qui fait tourner l’arbre, donc le modèle le fait tourner d’avant en arrière à vitesse constante. La fente ne fait pas tout le tour, donc l’arbre ne peut pas faire de tours complets. La plaque de fond, les tailles et l’amplitude du balancement sont inventées. La barre est faite plus longue que sur le dessin pour rester dans les deux guides. Le choix de la partie de la fente a été ajouté pour montrer où la vitesse change.",
  text: "En tournant l’arbre qui porte le bras courbe à fente, un mouvement rectiligne de vitesse variable est donné à la barre verticale."
});
