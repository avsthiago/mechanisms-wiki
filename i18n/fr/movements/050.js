M507.tr(50, {
  title: "Double joint de cardan",
  lede: "Deux joints de cardan avec une courte barre entre eux transmettent la rotation à travers deux coudes. Un seul joint fait accélérer et ralentir le second arbre à chaque tour. Le second joint annule cet effet, donc le dernier arbre tourne aussi régulièrement que le premier.",
  alt: "Deux arbres descendent vers la gauche et vers la droite comme un toit. Chacun s’élargit en une fourche de large bande plate, ouverte au bout. Entre eux se trouve une barre plate en forme de lunettes, dont les deux anneaux s’ouvrent vers les arbres. Une lourde croix plate à quatre larges bouts est fixée dans chaque joint, aux pointes d’une fourche d’arbre et d’un anneau de la barre. Chaque arbre finit dans un petit palier sur un montant et porte une aiguille rouge.",
  parts: {
    drive: { name: "Arbre moteur", note: "Il tourne à vitesse constante. Sa fourche est fixée à deux bouts de la première croix. Regarde son aiguille rouge." },
    driven: { name: "Arbre entraîné", note: "Sa fourche est fixée à deux bouts de la seconde croix. Regarde son aiguille rouge et compare-la à celle de l’arbre moteur." },
    link: { name: "Barre du milieu", note: "Deux fourches de bande plate d’un seul bloc, comme des lunettes dont les côtés extérieurs sont laissés ouverts. Elle accélère et ralentit deux fois à chaque tour." },
    cross: { name: "Croix", note: "Chaque croix est une pièce plate à quatre larges bouts. Deux bouts sont fixés dans la barre et deux dans la fourche d’un arbre." }
  },
  controls: {
    bend: { label: "Coude à chaque joint", presets: { 0: "Droit", 20: "Un peu coudé", 40: "Comme sur le dessin" } },
    twist: { label: "Fourches de la barre du milieu", options: { line: "Alignées", quarter: "Tournées d’un quart" } }
  },
  readouts: { in: "Motrice", mid: "Milieu", out: "Entraînée" },
  how: [
    "L’arbre de gauche fait tourner la barre du milieu par la première croix. La barre fait tourner l’arbre de droite par la seconde croix. Chaque fourche peut osciller sur sa paire de chevilles, donc la ligne des arbres peut se couder aux deux joints.",
    "Un joint coudé ne transmet pas la rotation de façon régulière. Regarde l’affichage Milieu. La barre va plus vite que l’arbre moteur deux fois à chaque tour, et plus lentement deux fois. Mais le second joint est coudé autant, et il fait la même chose à l’envers. Chaque fois que la barre accélère, le second joint ralentit de nouveau la rotation de la même quantité. Donc l’arbre entraîné tourne régulièrement.",
    "Cela ne marche que si les deux fourches de la barre sont à plat, alignées l’une avec l’autre. Essaie Tournées d’un quart et regarde l’affichage Entraînée. Maintenant le second joint ajoute à l’oscillation au lieu de la retirer. Essaie ensuite Droit et Comme sur le dessin avec les fourches alignées."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne montre que les deux bouts d’arbre, la barre du milieu et les deux croix. Les barres plates avec une cheville à chaque bout, en travers de l’avant de son dessin, sont lues ici comme des bras des croix vus de face. Les paliers, les montants et le socle, les aiguilles rouges et toutes les tailles ont été inventés. Le curseur du coude et le choix de tourner une fourche de la barre d’un quart ont été ajoutés pour montrer pourquoi les fourches sont faites alignées.",
  values: {},
  text: "Deux sortes de joints de cardan."
});
