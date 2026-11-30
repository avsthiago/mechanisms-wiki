M507.tr(30, {
  title: "Engrenages rectangulaires",
  lede: "Une petite roue dentée carrée entraîne une grande roue dentée carrée. La petite tourne régulièrement, mais la grande n’arrête pas d’accélérer et de ralentir. Une presse à imprimer s’en servait pour faire tourner un rouleau carré qui portait les caractères.",
  alt: "Deux roues dentées carrées côte à côte sur une plaque verticale. La petite, à gauche, est posée sur un coin comme un losange, et ce coin rencontre le milieu d’un côté de la grande. L’arbre de la grande roue est dans un bloc coulissant avec un ressort en spirale derrière.",
  parts: {
    drive: { name: "Roue motrice", note: "La petite roue carrée. Elle tourne à vitesse constante sur un arbre qui reste en place. Regarde sa bande rouge tourner régulièrement." },
    driven: { name: "Roue menée", note: "La grande roue carrée. La petite la fait tourner, plus vite puis plus lentement. Regarde sa bande rouge se hâter puis traîner." },
    slide: { name: "Bloc coulissant", note: "Un bloc qui tient l’arbre de la grande roue. Il glisse de côté entre deux rails, pour que la grande roue puisse reculer quand un coin a besoin de place." },
    spring: { name: "Ressort", note: "Il pousse le bloc coulissant vers la petite roue. Il garde les dents ensemble quand le bloc avance et recule." }
  },
  controls: { shape: { label: "Forme", options: { square: "Carrée", round: "Plus ronde" } } },
  readouts: { in: "Motrice", out: "Menée", shift: "Bloc déplacé" },
  how: [
    "Regarde les deux bandes rouges. La bande de la petite roue bleue tourne régulièrement. La bande de la grande roue orange accélère et ralentit quand ses côtés et ses coins passent.",
    "Un coin d’une roue carrée est plus loin de l’arbre que le milieu d’un côté. Les dents d’un coin vont donc plus vite que celles d’un côté, et la poussée sur la roue orange change sans cesse. Un coin demande aussi plus de place qu’un côté. C’est pourquoi l’arbre orange est dans un bloc vert qui coulisse. Le ressort repousse le bloc pour que les dents restent toujours ensemble.",
    "Ralentis bien la vitesse et regarde le bloc vert avancer et reculer. Puis choisis Plus ronde. Les roues sont plus bombées, le bloc bouge à peine et la vitesse reste plus régulière. Reviens à Carrée et compare."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne montre que les deux roues. Deux roues carrées ne peuvent pas rester engrenées sur des arbres qui ne bougent jamais, donc le bloc coulissant, les rails et le ressort ont été inventés pour qu’elles tournent. Les côtés sont un peu bombés et les coins arrondis pour que les roues roulent en douceur. Les tailles, le nombre de dents, les bandes rouges et le support sont inventés. La presse à imprimer est omise.",
  text: "Engrenages rectangulaires. Ils produisent une rotation de la roue menée à vitesse variable. Ils étaient utilisés sur une presse à imprimer, dont les caractères étaient placés sur un rouleau rectangulaire."
});
