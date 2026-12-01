M507.tr(111, {
  title: "Vis différentielle",
  lede: "Une vis creuse tourne dans un écrou fixe. Une vis plus mince, à filets plus fins, se trouve à l’intérieur et ne peut pas tourner. Le bloc au bout bas de la vis mince descend d’un tout petit pas à chaque tour de la poignée. Cela donne un mouvement très fin et très puissant, comme dans un micromètre.",
  alt: "Une épaisse vis verticale avec une poignée en croix au sommet tourne dans un écrou fixe. Une vis plus mince, à filets plus fins, sort de son bout bas et porte un bloc rouge, tenu à côté d’un montant vertical.",
  parts: {
    handle: { name: "Poignée", note: "Une barre en croix avec des boutons, fixée à la vis creuse. Tourne-la et la vis creuse tourne avec elle." },
    outer: { name: "Vis creuse", note: "Une épaisse vis percée d’un trou en son milieu. Son filet extérieur court dans l’écrou fixe, donc elle descend en tournant. La vis plus mince est à l’intérieur." },
    inner: { name: "Vis intérieure", note: "Une vis plus mince à l’intérieur de la vis creuse. Elle ne peut pas tourner, donc la vis creuse l’entraîne, mais elle recule aussi un peu à travers elle." },
    die: { name: "Bloc", note: "Le bloc au bout de la vis intérieure. Il glisse le long d’un montant vertical pour ne pas tourner. Regarde comme il bouge peu." }
  },
  controls: { inner: { label: "Filet intérieur", options: { "11": "Presque le même", "10": "Proche", "8": "Différent", "6": "Très éloigné" } } },
  readouts: { t: "Poignée", o: "Vis creuse", d: "Bloc" },
  values: { " turns": " tours" },
  how: [
    "Tourne la poignée. La vis creuse tourne dans l’écrou fixe et descend, d’un pas de son filet à chaque tour. La vis mince à l’intérieur ne peut pas tourner, donc elle est emportée avec elle.",
    "Mais la vis mince est vissée dans la vis creuse. Pendant que la vis creuse tourne, la vis mince est vissée en sens inverse à travers elle, d’un pas de son propre filet plus fin à chaque tour. Le bloc descend du grand pas, puis remonte du petit pas. Ce qui reste est la différence, qui est minuscule.",
    "Un mouvement minuscule pour un tour complet de la poignée veut dire que la poignée peut pousser très fort. Essaie Presque le même, puis Très éloigné. Regarde le bloc et sa valeur affichée."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. L’écrou et son montant, le socle, le guide du bloc, la poignée, les dimensions et les écarts des filets sont inventés. Les deux filets vont dans le même sens, parce que c’est ce qui fait du mouvement la différence des deux pas. La poignée tourne dans un sens puis dans l’autre pour que la course reste dans l’image. Le filet à l’intérieur de la vis creuse est omis, et la partie de la vis mince à l’intérieur de la vis creuse est cachée. Les quatre filets intérieurs ont été ajoutés pour comparer.",
  text: "Vis micrométrique. On peut obtenir une grande puissance avec ce dispositif. Les filets sont de pas différents et vont dans des sens différents ; par conséquent, une filière ou un écrou ajusté à la vis intérieure et plus petite ne parcourrait, à chaque tour de la vis creuse extérieure dans un écrou, que la longueur de la différence entre les pas."
});
