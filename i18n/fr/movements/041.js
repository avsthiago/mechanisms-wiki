M507.tr(41, {
  title: "Engrenages à dents inclinées",
  lede: "Deux roues dentées aux dents taillées en biais transmettent la rotation d’un arbre à l’autre. Chaque dent glisse dans sa partenaire peu à peu au lieu de tout d’un coup. Elles tournent donc plus en douceur et plus silencieusement que des roues à dents droites.",
  alt: "Deux roues dentées égales vues de profil, l’une au-dessus de l’autre sur des arbres couchés tenus entre deux montants. Leurs dents courent en biais sur les jantes et s’emboîtent là où les roues se rencontrent. Une dent de la roue du haut est rouge.",
  parts: {
    drive: { name: "Roue motrice", note: "La roue du haut. Ses dents courent en biais sur la jante, comme une partie de filet de vis." },
    driven: { name: "Roue entraînée", note: "La roue du bas. Ses dents penchent dans l’autre sens, donc elles s’ajustent à celles du haut là où les deux se rencontrent." },
    tooth: { name: "Dent marquée", note: "Une dent peinte en rouge. Regarde-la passer à l’endroit où les roues se rencontrent." }
  },
  controls: { teeth: { label: "Dents", options: { slant: "Inclinées", straight: "Droites" } } },
  readouts: { in: "Motrice", out: "Entraînée" },
  how: [
    "La roue du haut tourne et ses dents poussent la roue du bas dans l’autre sens. Les deux roues ont la même taille, donc elles tournent à la même vitesse. Un signe moins dans l’affichage veut dire l’autre sens.",
    "Regarde l’endroit où les roues se rencontrent. Une dent inclinée touche sa partenaire d’abord par un bout. Le point de contact glisse ensuite le long de la dent jusqu’à l’autre bout. Avant que cette dent lâche, la suivante a déjà commencé. Donc une dent porte toujours la poussée. Des roues comme celles-ci s’appellent des engrenages hélicoïdaux. L’inclinaison a un prix : elle pousse aussi chaque roue de côté le long de son arbre, donc les arbres doivent être bien tenus.",
    "Une dent droite rencontre sa partenaire sur toute sa longueur d’un coup, avec un petit choc. Essaie Droites, puis Inclinées, et regarde la dent rouge passer à l’endroit de rencontre."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne montre que les deux roues sur leurs arbres. Les montants, le socle, les tailles, l’inclinaison et le nombre de dents ont été inventés. Brown dessine les deux roues avec des dents penchées dans le même sens, mais elles doivent pencher en sens contraires pour s’ajuster, donc le modèle le montre. Les dents droites ont été ajoutées pour comparer.",
  values: {},
  text: "Mouvement de rotation transformé en mouvement de rotation. Les dents de ces engrenages, étant obliques, donnent un appui plus continu que les engrenages droits ordinaires."
});
