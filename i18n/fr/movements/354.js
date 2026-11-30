M507.tr(354, {
  title: "Crosse à rainure profilée",
  lede: "Une manivelle fait tourner un tenon en cercle. Le tenon court dans une rainure en boucle taillée dans une crosse, et la crosse emmène une tige vers le haut et vers le bas. La rainure est profilée pour que la tige avance à une vitesse constante, au lieu de ralentir près de chaque bout.",
  alt: "Un disque de manivelle rond devant une crosse en forme de nœud papillon. Une rainure en boucle dans la crosse se croise en son milieu, et un tenon rouge à l’arrière du disque y court. Une tige droite fixée à la crosse glisse dans un guide au-dessus et un en dessous.",
  parts: {
    disc: { name: "Disque de manivelle", note: "Un disque fixé sur un arbre. Le tenon est fixé près de son bord, à l’arrière. Le disque est dessiné transparent pour que tu voies le tenon." },
    pin: { name: "Bouton de manivelle", note: "La cheville rouge qui court dans la rainure. Regarde-la faire le tour de la boucle et se croiser au milieu." },
    yoke: { name: "Crosse", note: "Une plaque avec une rainure sur sa face avant. La rainure est une seule boucle sans fin qui se croise en son milieu, comme un huit." },
    rod: { name: "Tige", note: "Fixée à la crosse, au-dessus et en dessous. Elle glisse dans deux guides fixes, donc elle ne fait que monter et descendre droit." }
  },
  controls: { g: { label: "Crosse", options: { shaped: "Rainure profilée", plain: "Fente droite" } } },
  readouts: { v: "Vitesse de la tige", y: "Hauteur de la tige" },
  how: [
    "L’arbre tourne, et le tenon rouge décrit un cercle. Le tenon court dans une rainure de la crosse. La rainure est une boucle qui se bombe vers le haut d’un côté et vers le bas de l’autre, et qui se croise en son milieu.",
    "Avec une fente droite, la tige copie la hauteur du tenon. Le tenon monte vite quand il est à la hauteur de l’arbre, mais monte à peine en haut et en bas. La tige accélère donc et ralentit. La rainure profilée pousse la tige un peu en avant ou la retient en chaque point. La tige monte ainsi de la même quantité pour chaque petit bout de tour de la manivelle. Elle ne s’arrête qu’un instant pour repartir en sens inverse.",
    "Regarde la vitesse de la tige. Essaie la rainure profilée, puis la fente droite, et compare comment la vitesse change."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne donne pas la forme de la rainure, donc elle a été calculée ici : la boucle est le chemin que suit le tenon quand la tige avance à vitesse constante. Les guides, la plaque derrière eux, le palier avant, la base et toutes les dimensions ont été inventés. Le disque de manivelle est dessiné transparent pour qu’on voie le tenon. La fente droite a été ajoutée pour comparer.",
  text: "Une modification de la manivelle et de la crosse à coulisse, 93. La crosse contient une rainure sans fin dans laquelle travaille le bouton de manivelle, et qui est formée pour produire une vitesse uniforme du mouvement du bouton ou de la tige alternative."
});
