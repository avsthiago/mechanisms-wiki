M507.tr(10, {
  title: "Poulies coniques courbes",
  lede: "Deux cônes courbes pointent en sens opposés et sont reliés par une seule courroie. Celui du haut est creusé, celui du bas est bombé. Faire glisser la courroie change la vitesse du bas en douceur, et la courroie reste aussi tendue partout.",
  alt: "Deux longs cônes courbes sur des arbres horizontaux, l’un au-dessus de l’autre, pointant en sens opposés. Celui du haut a les flancs creusés, celui du bas les flancs bombés. Une courroie plate ouverte les relie et peut glisser sur leur longueur.",
  parts: {
    drive: { name: "Cône du haut", note: "Ses flancs sont creusés. Un moteur le fait tourner à vitesse constante, et il tire la courroie. Regarde sa bande foncée." },
    driven: { name: "Cône du bas", note: "Ses flancs sont bombés. Sa vitesse dépend de l’endroit où se trouve la courroie sur lui." },
    belt: { name: "Courroie", note: "Une seule boucle plate en cuir, non croisée. Elle peut glisser le long des cônes mais ne change jamais de longueur. Regarde la marque rouge faire le tour." }
  },
  controls: { pos: { label: "Position de la courroie", presets: { "0": "Lent", "50": "Milieu", "100": "Rapide" } } },
  readouts: { in: "Haut", out: "Bas" },
  how: [
    "Le cône du haut tourne à vitesse constante et tire la courroie. La courroie fait tourner le cône du bas dans le même sens. Là où le cône du haut est épais, le cône du bas est mince.",
    "À chaque tour d’un cône, la courroie fait une fois le tour de ce cône. En Rapide, la courroie est là où le cône du haut est épais et celui du bas est mince, donc le cône du bas tourne plus vite. En Lent, il tourne plus lentement.",
    "Une courroie non croisée a besoin d’un peu de longueur en plus entre une grande et une petite poulie. Les deux tailles ne peuvent donc pas simplement s’additionner pareil partout. Au milieu, là où les cônes sont les plus proches en taille, ils doivent être un peu plus gros. C’est pourquoi les flancs sont courbes. Essaie Lent, Milieu et Rapide. La courroie reste aussi tendue à chaque endroit."
  ],
  note: "Ce modèle est reconstruit d’après le dessin et la description de Brown. Les tailles et le bâti sont inventés, et le cône du haut est pris comme moteur. Brown ne donne pas les courbes. Ici, la courbe du haut a été choisie pour ressembler à son dessin. La courbe du bas a ensuite été calculée d’après la longueur exacte d’une courroie ouverte, pour que la courroie ait la même longueur partout. Son renflement vient de ce calcul, pas d’un tracé d’après le dessin. Les vraies transmissions à cônes ont une fourchette pour pousser la courroie ; elle est omise.",
  text: "Est une modification de 9, les poulies étant de forme différente."
});
