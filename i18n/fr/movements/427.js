M507.tr(427, {
  title: "Machine rotative à arbre excentré",
  lede: "Dans cette machine à vapeur, l’arbre n’est pas au milieu du cylindre. Son moyeu touche la paroi en haut et laisse un large espace en bas. Deux pistons traversent l’espace, et la vapeur les pousse en rond.",
  alt: "Un cylindre rond sur un pied avec deux tuyaux au-dessus, dessiné sans son couvercle avant. Un moyeu bleu se trouve en haut à l’intérieur et touche la paroi en haut. Deux barres orange partent d’un axe au centre du cylindre, passent dans des barres jaunes rondes du moyeu et vont jusqu’à la paroi.",
  parts: {
    case: { name: "Cylindre", note: "L’enveloppe ronde avec deux tuyaux au-dessus. Elle ne bouge pas. Le couvercle avant est enlevé pour que tu voies l’intérieur." },
    hub: { name: "Moyeu", note: "Un tambour creux fixé sur l’arbre. Regarde sa bande rouge. Il est plus haut que le centre du cylindre, donc il ne touche la paroi qu’en haut." },
    vane: { name: "Pistons", note: "Deux barres plates, chacune tenue par un anneau autour d’un axe au centre du cylindre. Elles pointent toujours droit vers l’extérieur à partir de ce centre, donc leurs pointes touchent toujours la paroi." },
    pack: { name: "Garnitures roulantes", note: "Deux barres rondes logées dans le moyeu. Chaque piston glisse à travers l’une d’elles. La barre ronde pivote un peu pour que le piston puisse s’incliner pendant que le moyeu tourne." }
  },
  controls: { steam: { label: "La vapeur entre par le", options: { left: "Tuyau de gauche", right: "Tuyau de droite" } } },
  readouts: { rpm: "Arbre", out: "Piston sorti" },
  closed: "Cylindre",
  how: [
    "Regarde le moyeu bleu. Son arbre est au-dessus du centre du cylindre. Le moyeu touche donc la paroi en haut, entre les deux tuyaux, et laisse un large espace tout autour du bas.",
    "Les pistons orange ne sont pas fixés au moyeu. Chacun est tenu par un anneau autour d’un axe tout au centre du cylindre. Cela garde sa pointe juste contre la paroi sur tout le tour. Le moyeu emporte les pistons avec lui. En tournant, ils glissent vers l’intérieur et l’extérieur à travers les barres jaunes rondes.",
    "La vapeur arrive par un tuyau et pousse un piston dans le large espace jusqu’à l’autre tuyau. Les points bleu foncé sont de la vapeur neuve et les points pâles de la vapeur usée. Les points enfermés entre les deux pistons s’étalent et pâlissent quand leur pièce grandit. Regarde de combien un piston sort du moyeu. Puis échange les tuyaux. Choisis Fermé pour voir la machine comme elle est de l’extérieur."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le couvercle avant est enlevé, et la vapeur est dessinée en petites boules bleues pour que tu la voies bouger. L’axe au centre appartient à ce couvercle, donc il est dessiné en gris et transparent. Brown dessine les deux pistons sur une même ligne droite. Ils ne s’alignent que deux fois par tour, donc le modèle démarre à un autre moment. Les dimensions, la forme du pied et le choix du tuyau ont été inventés.",
  text: "Une autre machine rotative, dans laquelle l’arbre B tourne dans des paliers fixes excentrés par rapport au cylindre. Les pistons A, A, glissent vers l’intérieur et l’extérieur dans des rainures du moyeu C, qui est concentrique à l’arbre, mais ils restent toujours radiaux par rapport au cylindre, maintenus ainsi par des anneaux (représentés en pointillé) qui s’ajustent sur des moyeux des fonds du cylindre. Les pistons glissent à travers des garnitures roulantes a, a, dans le moyeu C."
});
