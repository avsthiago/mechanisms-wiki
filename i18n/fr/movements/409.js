M507.tr(409, {
  title: "Compas de proportion",
  lede: "Deux longues jambes se croisent comme des ciseaux et ont une pointe acérée à chacune de leurs quatre extrémités. Les deux pointes du haut sont toujours écartées d’une fraction fixe de l’écart des deux pointes du bas. Mesure quelque chose avec un bout et reporte-le, plus grand ou plus petit, avec l’autre bout.",
  alt: "Deux jambes plates croisées en X, chacune avec une longue fente et une pointe acérée à chaque bout. Une coulisse ronde à anneaux se trouve à l’endroit où elles se croisent. De courts traits d’une échelle courent le long d’une jambe, à côté de la fente.",
  parts: {
    legs: { name: "Deux jambes", note: "Deux barres plates avec une longue fente dans chacune. Elles se croisent et tournent autour de la coulisse, et chacune se termine par une pointe acérée." },
    slide: { name: "Coulisse et vis", note: "Une cheville qui traverse les deux fentes, avec un anneau de chaque côté. On peut la déplacer le long des fentes et la bloquer avec une vis." },
    scale: { name: "Échelle", note: "Des traits le long d’une jambe. L’anneau indique le trait du rapport que tu as choisi." },
    gap: { name: "Écarts", note: "Des lignes rouges qui relient chaque paire de pointes. Regarde comme le grand écart grandit toujours avec le petit." }
  },
  controls: { ratio: { label: "Rapport des écarts", presets: { "1": "Même taille", "2": "Double", "3": "Triple" } } },
  speed: { label: "Vitesse", unit: " cycles par min" },
  readouts: { s: "Petit bout", l: "Grand bout", r: "Rapport" },
  how: [
    "La coulisse tient les deux jambes ensemble là où elles se croisent. Les jambes s’ouvrent et se ferment autour d’elle. Regarde les deux lignes rouges. Quand l’une s’allonge, l’autre aussi.",
    "Chaque paire de pointes est séparée du même angle, vue depuis la coulisse. L’écart à chaque bout dépend donc de la distance des pointes à la coulisse. Si les grands bouts sont deux fois plus loin de la coulisse que les petits, leur écart est toujours deux fois plus grand.",
    "Desserre la vis et déplace la coulisse le long des fentes. Essaie Même taille, puis Double, puis Triple, et compare les deux écarts."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Les deux jambes sont dessinées lisses, avec les fentes, la coulisse et une échelle le long d’une jambe. Les lignes rouges et l’ouverture et la fermeture ont été ajoutées pour montrer le rapport. Les tailles et les traits de l’échelle ont été inventés.",
  text: "Compas de proportion employé pour copier des dessins à une échelle plus grande ou plus petite donnée. Le pivot du compas est fixé dans une coulisse réglable dans les fentes longitudinales des jambes, et pouvant être bloquée par une vis de serrage ; les dimensions sont prises entre une paire de pointes et reportées avec l’autre paire, ainsi agrandies ou diminuées en proportion des distances relatives des pointes au pivot. Une échelle est prévue sur une jambe ou sur les deux pour indiquer la proportion."
});
