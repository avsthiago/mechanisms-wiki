M507.tr(11, {
  title: "Courroie vers un arbre à angle droit, sans poulies de guidage",
  lede: "Une courroie transmet la rotation d’un arbre horizontal à un autre qui le croise à angle droit. La courroie se tord simplement d’un quart de tour de chaque côté, donc aucune poulie de guidage n’est nécessaire. Le défaut, c’est que cela ne marche que dans un sens.",
  alt: "Un large tambour sur un arbre horizontal en haut, et une poulie à rayons en dessous à droite dont l’arbre pointe vers toi. Une courroie plate va tout droit de l’un à l’autre, en se tordant d’un quart de tour de chaque côté.",
  parts: {
    drive: { name: "Tambour du haut", note: "Un large tambour sur l’arbre du haut, qui va de gauche à droite. Il tourne en permanence et tire la courroie. Regarde la bande foncée sur son bout." },
    driven: { name: "Poulie du bas", note: "Une poulie à rayons sur un arbre qui pointe droit vers toi. Elle est à droite du tambour et en avant. Regarde son rayon foncé." },
    belt: { name: "Courroie", note: "Une seule boucle plate en cuir. Chaque brin fait un quart de tour entre les poulies. Regarde la marque rouge faire le tour." }
  },
  controls: { dir: { label: "Faire tourner le tambour", options: { "1": "En avant", "-1": "En arrière" } } },
  readouts: { in: "Tambour", out: "Poulie du bas", belt: "Courroie" },
  how: [
    "Le tambour tire la courroie le long de sa face avant. La courroie va vers le côté droit de la poulie du bas et passe en dessous. Puis elle remonte tout droit et revient vers l’arrière du tambour.",
    "Une courroie ne reste sur une poulie que si elle arrive bien droite, dans l’axe du milieu du bord. Ici, chaque brin quitte une poulie exactement dans l’axe du milieu de l’autre. C’est pourquoi la poulie du bas est d’un côté et en avant. Chaque brin se tord d’un quart de tour en chemin.",
    "Essaie en avant, puis en arrière. En arrière, chaque brin arrive de travers, donc la courroie se décale sur les bords et tombe. Reviens en avant avant qu’elle tombe et regarde-la revenir au milieu. Choisis en avant pour remettre une courroie tombée."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Les tailles, la distance entre les arbres et le bâti sont inventés. Brown ne dit pas quelle poulie entraîne ; ici, c’est le tambour. La vitesse à laquelle la courroie se décale est calculée d’après l’endroit où chaque brin arrive, comme si la courroie ne glissait jamais de côté sur un bord. Une vraie courroie glisse un peu, donc elle pourrait se décaler plus lentement.",
  values: { "off": "tombée", "sliding": "se décale", "on": "en place" },
  text: "Une autre méthode pour obtenir le même résultat que 3, sans poulies de guidage."
});
