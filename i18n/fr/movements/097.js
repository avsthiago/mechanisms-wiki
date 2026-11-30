M507.tr(97, {
  title: "Came en cœur à rainure",
  lede: "Une rainure en forme de cœur est taillée dans un disque qui tourne, et une cheville fixée à une barre court dans la rainure. La rainure pousse la barre vers l’extérieur et la ramène, à la même vitesse dans chaque sens. Il n’y a pas besoin de ressort.",
  alt: "Un disque rond sur un arbre, avec un canal en forme de cœur taillé dans sa face, la pointe du cœur à gauche. Une petite cheville se trouve dans le canal, dans le creux à droite. La cheville est au bout d’une barre droite qui va vers la droite à travers deux guides.",
  parts: {
    cam: { name: "Disque à rainure", note: "Un disque rond avec un canal en forme de cœur taillé dans sa face. Le canal est la seule chose qui déplace la barre." },
    pin: { name: "Cheville", note: "Une courte cheville qui entre dans la rainure et glisse le long d’elle. Regarde-la : elle va et revient une fois à chaque tour." },
    bar: { name: "Barre", note: "Elle glisse en ligne droite dans ses guides. La cheville l’emmène vers l’extérieur et vers l’intérieur." }
  },
  controls: { size: { label: "Taille du cœur", options: { "40": "Petit", "68": "Moyen", "90": "Grand" } } },
  readouts: { pos: "Position de la barre", vel: "Vitesse de la barre" },
  how: [
    "Regarde la cheville. Elle part du creux à droite, là où la rainure est le plus près du centre. Pendant que le disque tourne, la rainure s’éloigne de façon droite et régulière. Sa paroi pousse la cheville, et la cheville pousse la barre. Un demi-tour plus tard, la pointe du cœur arrive à la cheville, et la barre est aussi loin qu’elle peut aller.",
    "Ensuite la rainure revient vers l’intérieur tout aussi régulièrement. Cette fois, l’autre paroi de la rainure repousse la cheville et ramène la barre. Une came simple a besoin d’un ressort pour cela, mais ici la cheville ne peut pas sortir de la rainure. La barre avance à la même vitesse tout du long et ne fait que changer de sens à chaque bout. La vitesse affichée reste la même, et seul son signe change.",
    "La forme est le même cœur que celui d’une came simple, avec la rainure taillée au milieu de lui. Essaie Petit, Moyen et Grand. Un cœur plus grand donne une poussée plus longue, donc la barre va plus vite à la même vitesse de rotation."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La cheville, la barre, les guides, la plaque arrière et l’arbre sont inventés, de même que la profondeur de la rainure. La rainure a la forme qui fait que le centre de la cheville avance exactement en ligne droite à vitesse constante. Le choix de la taille du cœur a été ajouté pour montrer comment la poussée change.",
  text: "Ceci est une came en cœur, semblable à la 96, sauf qu’elle est à rainure."
});
