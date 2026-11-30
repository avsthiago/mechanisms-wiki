M507.tr(260, {
  title: "Entraînement différentiel à vis",
  lede: "Une vis et son écrou sont tous deux tournés, chacun par son propre engrenage, dans le même sens. S’ils tournent à la même vitesse, la vis reste en place. Quand l’un tourne un peu plus vite, la vis avance très lentement et avec une grande force.",
  alt: "Un long pignon mince sur un arbre du haut entraîne une grande roue dentée sur un arbre du bas. Un pignon plus petit sur le même arbre du haut entraîne une seconde grande roue dentée. Une vis part de la première roue, traverse le moyeu de la seconde et passe dans un court montant.",
  parts: {
    drive: { name: "Arbre moteur", note: "L’arbre du haut avec deux petites roues dentées, appelées pignons. Le long pignon fait tourner la roue de la vis et le court fait tourner la roue de l’écrou." },
    dw: { name: "Roue de la vis", note: "Fixée à la vis, donc les deux tournent ensemble. Elle glisse le long du long pignon quand la vis avance." },
    screw: { name: "Vis", note: "Elle tourne avec la roue de la vis et traverse l’écrou. Regarde-la avancer ou reculer lentement dans le court montant." },
    ew: { name: "Roue de l’écrou", note: "Son moyeu est l’écrou. Elle tourne dans le court montant mais ne peut pas bouger de côté." }
  },
  controls: { set: { label: "Vitesses des engrenages", options: { same: "Égales", near: "Presque égales", far: "Très différentes" } } },
  speed: { label: "Arbre moteur" },
  readouts: { d: "Roue de la vis", e: "Roue de l’écrou", x: "Vis" },
  how: [
    "L’arbre du haut fait tourner les deux grandes roues dans le même sens. Une roue tient la vis. L’autre roue tient l’écrou, donc l’écrou tourne autour de la vis.",
    "Une vis ne traverse son écrou que si l’un tourne plus vite que l’autre. Si les deux tournent à la même vitesse, ils tournent ensemble comme une seule pièce et la vis reste où elle est. Si l’écrou prend un peu d’avance à chaque tour, la vis avance de ce petit écart. Donc la vis avance de la différence de vitesse, pas de la vitesse elle-même.",
    "Essaie Égales : la vis reste immobile alors que tout tourne. Puis essaie Presque égales et Très différentes, et compare la vitesse à laquelle la vis avance."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Les dimensions, le nombre de dents et le pas du filet ont été inventés. Le socle et le support à l’arrière qui tient le bout droit de l’arbre du haut ont été ajoutés ; Brown laisse ce bout libre. Une vis ne peut aller que jusqu’à un certain point, donc le modèle inverse le sens de l’arbre moteur à chaque bout de sa course.",
  values: {},
  text: "Un mouvement différentiel. La vis C travaille dans un écrou fixé au moyeu de la roue E, l’écrou étant libre de tourner dans un palier du plus court montant, mais empêché par le palier de tout mouvement latéral. L’arbre de la vis est fixé dans la roue D. L’arbre moteur A porte deux pignons, F et B. Si ces pignons avaient une taille telle qu’ils fassent tourner les deux roues D et E avec une vitesse égale, la vis resterait immobile ; mais lesdites roues étant entraînées à des vitesses inégales, la vis avance selon la différence de vitesse."
});
