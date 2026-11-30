M507.tr(329, {
  title: "Guide à engrenage pour tige de piston",
  lede: "Un petit engrenage roule à l’intérieur d’une couronne fixe dentée, deux fois plus grande que lui. Un point du bord du petit engrenage monte et descend tout droit, sans aucun écart de côté. La tige de piston est fixée à ce point, donc elle n’a besoin d’aucun autre guide.",
  alt: "Un grand volant d’inertie à quatre rayons et, devant lui, une couronne fixe dentée à l’intérieur, tenue par deux pieds inclinés. Une petite roue dentée, moitié moins large, roule à l’intérieur de la couronne, portée sur une cheville par un plateau de l’arbre principal. Une tige de piston verticale est fixée au bord du petit engrenage et descend dans un cylindre.",
  parts: {
    crank: { name: "Arbre, plateau et volant d’inertie", note: "L’arbre principal fait tourner le volant d’inertie et un plateau rond. Une cheville sur le plateau porte le petit engrenage en rond." },
    wheel: { name: "Petit engrenage", note: "Un engrenage moitié moins large que la couronne. Il tourne sur la cheville du plateau et roule tout autour à l’intérieur de la couronne." },
    ring: { name: "Couronne fixe", note: "Une couronne dentée à l’intérieur, tenue immobile par les deux pieds. Le petit engrenage roule tout autour." },
    rod: { name: "Tige de piston", note: "Fixée au bord du petit engrenage. Elle descend dans le cylindre, où la vapeur pousse le piston." },
    dot: { name: "Point rouge", note: "Un point du petit engrenage. Regarde la ligne qu’il dessine. Utilise la commande pour le déplacer." }
  },
  controls: { k: { label: "Point rouge", options: { "1": "Sur le bord", "0.5": "À mi-chemin", "0": "Au centre" } } },
  closed: "Cylindre",
  readouts: { p: "Piston", s: "Point de côté" },
  how: [
    "Le plateau de l’arbre porte le petit engrenage en rond. Ses dents roulent sur les dents de la couronne fixe. Quand il est porté dans un sens, le roulement le fait tourner sur lui-même dans l’autre sens, à la même vitesse.",
    "La couronne est exactement deux fois plus large que le petit engrenage. À cause de cela, un point du bord du petit engrenage ne tourne pas en boucle. Il glisse de haut en bas le long d’une ligne droite qui traverse le milieu de la couronne. La tige de piston est fixée à ce point, donc elle va tout droit, de haut en bas. Rien ne la pousse de côté, donc elle n’a pas besoin de glissière.",
    "Essaie le point rouge sur le bord, puis à mi-chemin, puis au centre. Seul un point du bord dessine une ligne droite. Les autres dessinent un ovale ou un cercle. Choisis Fermé pour voir le cylindre tel qu’il apparaît de l’extérieur."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le cylindre, son couvercle, la base, le palier derrière le volant d’inertie, le bras qui porte la cheville du petit engrenage, le nombre de dents et toutes les dimensions sont inventés. Le cylindre est dessiné transparent pour que le piston se voie. Le point rouge et sa ligne ont été ajoutés pour montrer le trajet.",
  text: "Un guide de tige de piston. La tige de piston A est reliée à un bouton fixé à une roue dentée B, qui tourne sur un bouton de manivelle porté par un plateau C, solidaire de l’arbre. La roue B tourne autour d’un engrenage fixe à denture intérieure D, de diamètre double de celui de B, et ainsi un mouvement est donné au bouton de manivelle, et la tige de piston est maintenue droite."
});
