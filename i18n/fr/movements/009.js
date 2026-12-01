M507.tr(9, {
  title: "Poulies coniques",
  lede: "Deux cônes pointent en sens opposés et sont reliés par une seule courroie. Faire glisser la courroie le long des cônes change la vitesse du cône du bas petit à petit, sans à-coups. Les machines à filer le coton s’en servent pour accélérer ou ralentir en douceur.",
  alt: "Deux longs cônes sur des arbres horizontaux, l’un au-dessus de l’autre, pointant en sens opposés. Une courroie plate croisée les relie et peut glisser sur leur longueur.",
  parts: {
    drive: { name: "Cône du haut", note: "Entraîné par un moteur à vitesse constante. Il tire la courroie. Regarde sa bande foncée." },
    driven: { name: "Cône du bas", note: "Il pointe dans l’autre sens. Sa vitesse dépend de l’endroit où se trouve la courroie sur lui." },
    belt: { name: "Courroie", note: "Une seule boucle plate en cuir, croisée entre les cônes. Elle peut glisser le long d’eux mais ne change jamais de longueur. Regarde la marque rouge faire le tour." }
  },
  controls: { pos: { label: "Position de la courroie", presets: { "0": "Lent", "50": "Milieu", "100": "Rapide" } } },
  readouts: { in: "Haut", out: "Bas" },
  how: [
    "Le cône du haut tourne à vitesse constante et tire la courroie. La courroie est croisée, donc elle fait tourner le cône du bas dans l’autre sens. Là où le cône du haut est épais, le cône du bas est mince.",
    "À chaque tour d’un cône, la courroie fait une fois le tour de ce cône. En Rapide, la courroie est là où le cône du haut est épais et celui du bas est mince. Le cône du bas tourne donc plus vite que celui du haut.",
    "Une seule courroie doit convenir à tous les endroits le long des cônes. Une courroie croisée garde la même longueur si les deux tailles s’additionnent toujours pareil. Des cônes droits font exactement cela. Essaie Lent, puis fais glisser doucement jusqu’à Rapide, et regarde la vitesse du bas monter pendant que la courroie reste tendue."
  ],
  note: "Ce modèle est reconstruit d’après le dessin et la description de Brown. Les tailles et le bâti sont inventés, et le cône du haut est pris comme moteur. Le dessin de Brown montre la courroie de profil, donc on ne peut pas savoir si elle est croisée. Ici, elle l’est, car alors des cônes droits gardent exactement la même longueur de courroie. Avec une courroie ouverte, des cônes droits la laisseraient un peu lâche au milieu. Les vraies transmissions à cônes ont une fourchette pour pousser la courroie ; elle est omise.",
  text: "Poulies coniques servant au même but que 8. Ce mouvement est utilisé dans les machines pour le coton, et dans toutes les machines qui doivent tourner avec une vitesse augmentant ou diminuant graduellement."
});
