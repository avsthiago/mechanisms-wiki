M507.tr(397, {
  title: "Commande de navette de machine à coudre",
  lede: "Une manivelle tourne à vitesse constante, mais la navette s’arrête pendant la moitié de chaque tour. Puis elle file de l’autre côté et revient. Les machines à coudre employaient cela pour attendre l’aiguille, puis passer la navette dans la boucle du fil.",
  alt: "Un levier courbe et dressé, en forme de long S, se tient sur un pivot en bas. Une fente courbe court le long de son milieu. Une manivelle à côté porte une cheville rouge qui glisse dans la fente. Du haut du levier, une biellette plate va vers la gauche jusqu’à un bloc qui coulisse sous une barre fixe.",
  parts: {
    crank: { name: "Manivelle", note: "Elle tourne régulièrement sur son arbre. Sa cheville rouge glisse dans la fente du levier. Regarde la cheville." },
    lever: { name: "Levier courbe", note: "Il oscille sur le pivot à son pied. La moitié de sa fente est courbée autour de l’arbre de la manivelle : là, la cheville glisse sans le déplacer." },
    link: { name: "Biellette", note: "Elle relie le haut du levier au poussoir de la navette." },
    driver: { name: "Poussoir de navette", note: "Il coulisse sous la barre et porterait la navette. Il attend, puis va vers la droite et revient." }
  },
  readouts: { cr: "Manivelle", sh: "Navette" },
  how: [
    "La manivelle tourne à vitesse constante. Sa cheville rouge se trouve dans une fente courbe du levier. Le levier ne peut qu’osciller sur le pivot à son pied.",
    "La moitié de la fente est courbée en cercle autour de l’arbre de la manivelle. Pendant que la cheville parcourt cette moitié, elle glisse simplement le long de la fente et le levier reste immobile. Pendant l’autre moitié du tour, la cheville n’est plus sur ce cercle. Elle tire le levier vers la droite et le ramène. La biellette transmet cela au poussoir de la navette. La navette attend donc un demi-tour, puis part et revient.",
    "Baisse la vitesse et regarde les valeurs affichées. L’angle de la manivelle ne cesse d’augmenter, mais la valeur de la navette reste à 0 mm pendant la moitié de chaque tour."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le palier de la manivelle, le support au pied, les montants qui tiennent la barre et toutes les tailles ont été inventés. La manivelle est dessinée plus courte que sur la figure de Brown. Avec sa manivelle plus longue, le levier devrait osciller si loin que la biellette n’atteindrait pas la barre. La navette elle-même est laissée de côté.",
  text: "Mouvement circulaire continu converti en mouvement rectiligne alternatif intermittent. Mouvement employé sur plusieurs machines à coudre pour entraîner la navette. Le même mouvement est appliqué aux presses d’impression cylindriques à trois révolutions."
});
