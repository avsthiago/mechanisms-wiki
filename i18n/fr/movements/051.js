M507.tr(51, {
  title: "Joint de cardan",
  lede: "Un joint de cardan permet à un arbre d’en faire tourner un autre qui le rejoint en formant un angle. Chaque arbre finit par une fourche de lourde bande plate, ouverte du côté éloigné. Une croix fixée entre les deux fourches les relie, donc la rotation passe le coude.",
  alt: "Deux arbres descendent vers la gauche et vers la droite comme un toit peu incliné. Chacun s’élargit en une fourche de large bande plate qui s’arrondit comme un ovale mais reste ouverte au bout. Les deux fourches se croisent, et une lourde croix plate à quatre larges bouts est fixée entre elles, aux pointes des fourches. Chaque arbre finit dans un petit palier sur un montant et porte une aiguille rouge.",
  parts: {
    drive: { name: "Arbre moteur", note: "Il tourne à vitesse constante. Sa fourche est fixée à deux bouts de la croix. Regarde son aiguille rouge." },
    driven: { name: "Arbre entraîné", note: "Sa fourche est fixée aux deux autres bouts de la croix. Regarde son aiguille rouge prendre de l’avance et retomber quand le joint est coudé." },
    cross: { name: "Croix", note: "Une pièce plate à quatre bras, étroite au milieu et large aux bouts. Deux bouts sont fixés dans chaque fourche, donc les fourches peuvent s’incliner l’une par rapport à l’autre et tourner quand même ensemble." }
  },
  controls: { bend: { label: "Coude entre les arbres", presets: { 0: "Droit", 20: "Un peu coudé", 40: "Comme sur le dessin" } } },
  readouts: { in: "Motrice", out: "Entraînée" },
  how: [
    "L’arbre de gauche tourne, et sa fourche entraîne deux bouts de la croix avec elle. Les deux autres bouts sont fixés dans la fourche de l’arbre de droite, donc cet arbre doit tourner aussi. Chaque fourche peut osciller sur sa propre paire de chevilles. Le côté ouvert de chaque fourche laisse la place à l’autre fourche pour passer. C’est ce qui permet aux deux arbres de se rejoindre en formant un angle.",
    "Quand les arbres sont sur une même ligne droite, les deux tournent à la même vitesse. Quand ils sont coudés, l’arbre entraîné fait toujours un tour pour chaque tour de l’arbre moteur, mais pas régulièrement. Deux fois à chaque tour, il va plus vite que l’arbre moteur, et deux fois plus lentement. La croix doit osciller en tournant, et l’oscillation pousse l’arbre entraîné en avant puis le laisse retomber.",
    "Essaie Droit, puis Un peu coudé, puis Comme sur le dessin. Regarde l’affichage Entraînée et les deux aiguilles rouges. Plus le joint est coudé, plus la vitesse varie."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne montre que les deux bouts d’arbre, leurs fourches et la croix. Les paliers, les montants et le socle, les aiguilles rouges et toutes les tailles ont été inventés. Le curseur du coude a été ajouté pour montrer ce que change l’angle.",
  values: {},
  text: "Deux sortes de joints de cardan."
});
