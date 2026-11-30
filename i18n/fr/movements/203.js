M507.tr(203, {
  title: "Bras courbe à fente et bras droit",
  lede: "Un bras en forme de crochet oscille d’avant en arrière à vitesse constante. Une cheville d’un bras droit glisse dans sa fente courbe. Le bras droit oscille aussi, mais lentement à un bout de la fente et plus vite à l’autre.",
  alt: "Un bras plat en forme de crochet sur un pivot en bas à gauche, avec une longue fente courbe qui monte le long de son côté et passe sur son sommet. Un bras droit sur un pivot à droite s’étend vers la gauche, et une cheville rouge à son bout est dans la fente.",
  parts: {
    curved: { name: "Bras courbe", note: "Un bras plat en forme de crochet, avec une fente courbe découpée à travers. Il oscille sur son pivot du bas à vitesse constante." },
    straight: { name: "Bras droit", note: "Il oscille sur le pivot de droite. Son bout est derrière le bras courbe, et une cheville qui en sort traverse la fente." },
    pin: { name: "Cheville", note: "Fixée au bras droit et tenue dans la fente. Regarde-la glisser le long de la fente pendant que le bras courbe oscille." }
  },
  controls: { part: { label: "Partie de la fente utilisée", options: { top: "Bout droit", most: "Presque toute la fente", curve: "Partie courbe" } } },
  readouts: { a: "Bras courbe", b: "Bras droit" },
  how: [
    "Le bras courbe oscille d’avant en arrière à vitesse constante. La cheville doit rester dans la fente, et le bras droit ne peut qu’osciller autour de son propre pivot. La cheville est donc poussée vers le haut ou le bas, et le bras droit oscille avec elle.",
    "Là où la fente passe tout droit sur le haut, elle glisse surtout le long de la cheville. La cheville est à peine poussée, donc le bras droit avance doucement. Là où la fente se courbe vers le bas, elle pousse la cheville bien plus fort, et le bras droit va plus vite. Le même balancement régulier donne une vitesse qui change.",
    "Essaie Bout droit, puis Partie courbe, et compare la vitesse du bras droit dans l’indication. Avec Presque toute la fente, tu le vois avancer doucement puis se presser à chaque balancement."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne montre pas ce qui fait osciller le bras courbe, donc le modèle le fait osciller à vitesse constante et le retourne à chaque bout. La plaque de fond, les chevilles de pivot, les tailles et l’amplitude du balancement sont inventées. Le choix de la partie de la fente a été ajouté pour montrer où la vitesse change.",
  text: "Un mouvement vibratoire régulier du bras courbe à fente donne une vibration variable au bras droit."
});
