M507.tr(55, {
  title: "Deux vitesses avec un seul pignon",
  lede: "Un petit engrenage fait tourner deux engrenages plus grands qui ont le même centre. L’un tourne dans un sens, l’autre dans l’autre sens, chacun à sa propre vitesse. Ainsi une seule commande peut donner deux vitesses à la fois.",
  alt: "Une grande couronne avec des dents sur son bord intérieur. En son centre se trouve un engrenage ordinaire sur le même axe. Un petit engrenage est placé entre eux à gauche, ses dents prises dans les deux. Une bande sombre marque l’engrenage du centre et une bande rouge marque la couronne.",
  parts: {
    drive: { name: "Pignon", note: "Le petit engrenage moteur. Il reste en place et touche les deux autres engrenages à la fois." },
    driven: { name: "Engrenage intérieur", note: "Un engrenage ordinaire au milieu, poussé par l’extérieur du pignon. Regarde la bande sombre. Il tourne dans le sens opposé au pignon." },
    ring: { name: "Couronne", note: "Une grande couronne avec ses dents à l’intérieur, poussée par l’autre côté du pignon. Regarde la bande rouge. Elle tourne dans le même sens que le pignon, mais lentement." }
  },
  controls: { size: { label: "Engrenage intérieur", options: { small: "Petit", mid: "Moyen", big: "Grand" } } },
  readouts: { in: "Pignon", a: "Engrenage intérieur", c: "Couronne" },
  how: [
    "Le petit engrenage, appelé pignon, tourne régulièrement. Ses dents atteignent l’engrenage intérieur d’un côté et la couronne de l’autre. Les deux se mettent à tourner, mais en sens contraires. Un signe moins dans l’affichage veut dire l’autre sens.",
    "L’engrenage intérieur touche l’extérieur du pignon, donc il tourne à l’opposé, comme deux engrenages côte à côte. La couronne entoure le pignon, donc elle est entraînée dans le même sens. La couronne a bien plus de dents que l’engrenage intérieur, donc elle tourne beaucoup plus lentement.",
    "Essaie Petit, puis Moyen, puis Grand. La couronne reste la même et tourne presque à la même vitesse. L’engrenage intérieur ralentit beaucoup en grandissant. Regarde les deux bandes."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne montre que les trois engrenages. La plaque, le montant qui tient le pignon, les rayons de la couronne et son arbre creux, les tailles et le nombre de dents ont été inventés. Le choix de la taille de l’engrenage intérieur a été ajouté pour montrer comment il fixe les vitesses.",
  values: {},
  text: "Vitesse différente donnée à deux engrenages, A et C, sur le même arbre, par le pignon D."
});
