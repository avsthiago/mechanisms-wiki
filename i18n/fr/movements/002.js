M507.tr(2, {
  title: "Poulies et courroie croisée",
  lede: "Deux poulies sont reliées par une courroie qui se croise entre elles. Le croisement fait tourner la poulie du haut dans le sens contraire de celle du bas. C’est une façon simple de faire tourner un arbre à l’envers.",
  alt: "Deux poulies à rayons, l’une au-dessus de l’autre, reliées par une courroie plate qui se croise entre elles. La poulie du bas entraîne et celle du haut tourne dans l’autre sens.",
  parts: {
    drive: { name: "Poulie motrice", note: "La poulie du bas. Un moteur fait tourner son arbre, et elle tire la courroie." },
    driven: { name: "Poulie menée", note: "La poulie du haut. La courroie la fait tourner dans le sens contraire. Regarde son rayon foncé pour voir sa vitesse." },
    belt: { name: "Courroie", note: "Une boucle plate en cuir, croisée entre les poulies. Chaque moitié fait un demi-tour sur elle-même, donc c’est toujours le même côté qui touche les poulies. Regarde la marque rouge faire le tour." },
    shaft: { name: "Arbres", note: "Chaque poulie est fixée à un arbre. Les arbres tournent dans des paliers sur le bâti, derrière." }
  },
  controls: { size: { label: "Taille de la poulie du haut", options: { "0.5": "Moitié", "1": "Pareille", "2": "Double" } } },
  readouts: { in: "Poulie du bas", out: "Poulie du haut" },
  how: [
    "La courroie quitte la poulie du bas d’un côté et arrive sur la poulie du haut de l’autre côté. Elle tire donc la poulie du haut en sens contraire. Les deux moitiés de la courroie frottent là où elles se croisent.",
    "La courroie ne glisse pas, donc les deux bords vont aussi vite qu’elle. Une poulie deux fois plus large tourne deux fois moins vite.",
    "Essaie la poulie du haut avec la moitié de la taille, puis avec le double. Regarde où la courroie se croise. Le croisement se rapproche de la plus petite poulie."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Les tailles, la distance entre les arbres et le bâti derrière sont inventés. Brown dessine les deux poulies de la même taille ; les deux autres tailles ont été ajoutées pour montrer le changement de vitesse. Son texte décrit aussi trois poulies et deux courroies pour faire tourner un arbre dans un sens ou dans l’autre ; cela n’est pas montré ici.",
  text: "Diffère de 1 par une courroie croisée à la place de la courroie ouverte. Ici, le sens de rotation des poulies est inversé. En plaçant trois poulies côte à côte sur l’arbre à entraîner, celle du milieu fixe et les deux autres folles sur lui, et en utilisant à la fois une courroie ouverte et une courroie croisée, on peut inverser le sens de cet arbre sans arrêter ni inverser le moteur. Une courroie sera toujours sur la poulie fixe, et l’autre sur l’une des poulies folles. L’arbre sera entraîné dans un sens ou dans l’autre selon que la courroie ouverte ou la courroie croisée se trouve sur la poulie fixe."
});
