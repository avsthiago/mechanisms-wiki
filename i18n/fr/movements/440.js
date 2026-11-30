M507.tr(440, {
  title: "Auge basculante",
  lede: "Une auge partagée en deux moitiés bascule sur un axe comme une balançoire. Un courant d’eau régulier remplit une moitié jusqu’à ce que son poids fasse basculer l’auge. L’eau se vide et l’autre moitié passe sous le courant. L’auge continue de basculer toute seule, et elle peut servir à compter l’eau.",
  alt: "Une longue auge divisée au milieu, en équilibre sur un axe entre deux montants sur un socle. L’eau tombe d’une goulotte sur la moitié haute pendant que la moitié basse déverse son eau.",
  parts: {
    frame: { name: "Bâti", note: "Le socle et deux montants qui tiennent l’axe sur lequel l’auge tourne. Il ne bouge pas." },
    trough: { name: "Auge", note: "Deux caisses ouvertes bout à bout. Elle penche d’un côté, puis de l’autre, et chaque moitié vide son eau quand elle descend." },
    ridge: { name: "Arête", note: "Le bord supérieur de la cloison entre les moitiés. Regarde-la osciller : l’eau tombe d’un côté ou de l’autre." }
  },
  controls: { flow: { label: "Eau versée", presets: { 1: "Un filet", 2: "Régulier", 4: "Beaucoup" } } },
  readouts: { t: "Inclinaison", n: "Basculements", o: "Eau sortie" },
  how: [
    "L’eau tombe de la goulotte sur la moitié haute de l’auge. Cette moitié a un bout fermé près de l’axe, donc l’eau s’y rassemble. En se remplissant, son poids tire ce côté vers le bas.",
    "Quand le poids l’emporte, l’auge bascule et s’arrête contre un bloc. La moitié pleine est maintenant basse et son eau s’écoule par le bout ouvert. Au même moment, l’arête passe de l’autre côté, donc le courant tombe dans l’autre moitié, qui est maintenant haute.",
    "Cette moitié se remplit et bascule à son tour, et ainsi de suite. Chaque basculement verse à peu près la même quantité d’eau, donc compter les basculements mesure l’eau. Essaie un filet, puis beaucoup, et compare la fréquence des basculements."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le socle, les montants, les blocs qui arrêtent l’auge et la goulotte ont été inventés pour qu’il tienne debout. La paroi avant de l’auge est transparente pour que tu voies l’eau. Le poids de l’auge et la quantité d’eau nécessaire pour la faire basculer sont choisis pour que le balancement marche. Le niveau de l’eau est calculé d’après la façon dont l’eau se pose dans les moitiés inclinées.",
  text: "Représente une auge divisée transversalement en parties égales et soutenue sur un axe par un bâti placé en dessous. Sous la chute de l’eau qui remplit un côté de la division, l’auge est mise en vibration sur son axe, et en même temps qu’elle déverse l’eau, le côté opposé est amené sous le courant et rempli, ce qui produit de la même manière la vibration de l’auge en sens inverse. On l’a employée comme compteur d’eau."
});
