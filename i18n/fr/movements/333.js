M507.tr(333, {
  title: "Parallélogramme spécial",
  lede: "Un balancier repose sur deux appuis oscillants au lieu d’une cheville fixe. Quand il bascule, son bout éloigné glisse presque en ligne droite. Ce bout peut mener une tige de piston sans aucun autre guide.",
  alt: "Un long balancier incliné. Une biellette fixée à une cheville fixe à gauche le tient en son milieu, et un court montant oscillant à droite tient son bout bas. Une tige de piston pend du bout haut du balancier dans un cylindre transparent incliné. En dessous, une tige pend du milieu du balancier jusqu’à un levier qui oscille sur la même cheville que le montant.",
  parts: {
    beam: { name: "Balancier", note: "Il n’a pas de cheville fixe à lui. Il est suspendu entre la biellette de rayon et le montant oscillant, donc ses deux bouts se déplacent." },
    radius: { name: "Biellette de rayon", note: "Oscille sur une cheville fixe à gauche et entraîne le milieu du balancier sur une courbe." },
    post: { name: "Montant oscillant", note: "Un court montant sur une cheville fixe. Son sommet tient le bout bas du balancier et le laisse glisser presque droit sur le côté." },
    drive: { name: "Levier bas et tige", note: "Une tige va du milieu du balancier à un levier monté sur la cheville du montant. Ils suivent le balancier et pourraient transmettre son oscillation à une pompe ou à une manivelle." },
    rod: { name: "Tige de piston", note: "Pend du bout haut du balancier. Regarde sa trace rouge rester droite." }
  },
  controls: { swing: { label: "Débattement de la biellette", presets: { 6: "Court", 15: "Habituel", 18: "Long" } } },
  readouts: { beam: "Balancier", off: "Écart", worst: "Pire écart" },
  closed: "Cylindre",
  how: [
    "Regarde le bout haut du balancier. Sa trace rouge est une ligne droite inclinée, alors qu’aucun guide ne le tient. Le bout bas du balancier glisse presque droit sur le côté, au sommet du montant oscillant.",
    "Le milieu du balancier est à peu près aussi loin de la cheville fixe que de chaque bout du balancier. Les deux bouts et la cheville fixe restent donc proches d’un même cercle autour du milieu. Quand un bout glisse le long d’une ligne qui passe par ce cercle, l’autre bout doit se déplacer le long de la ligne à angle droit avec elle, passant par la cheville fixe. Le sommet du montant décrit une courbe, pas une ligne, donc le trajet n’est que presque droit.",
    "La mesure Écart montre de combien la tige s’éloigne de sa ligne, en millimètres. Essaie un débattement court, puis un long, et compare le pire écart. Choisis Fermé pour voir le cylindre comme on le voit de l’extérieur."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown dit seulement qu’il sert dans des cas particuliers et ne dit pas ce qui l’entraîne ni à quoi servent la tige et le levier du bas. Ici, la biellette de rayon est balancée régulièrement, et la tige et le levier du bas ne font que suivre. Le petit bouton à mi-hauteur de cette tige est dessiné comme un collier. La cheville du montant oscillant a été un peu déplacée et le bout haut du balancier un peu allongé, pour que la ligne soit aussi droite que possible. Le cylindre, le sol et les paliers des chevilles fixes ont été ajoutés. Le dessin montre le balancier en haut de son débattement.",
  text: "Un parallélogramme utilisé seulement dans des cas particuliers."
});
