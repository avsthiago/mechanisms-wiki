M507.tr(150, {
  title: "Cames de détente pour un tiroir",
  lede: "Quatre cames de tailles différentes sont côte à côte sur un même arbre qui tourne. Fais glisser l’ensemble de cames le long de l’arbre, et une autre came se retrouve sous le levier. Une plus grande came soulève plus haut le levier, donc la tige du tiroir bouge plus loin.",
  alt: "Un arbre vu par le bout, avec quatre cames rondes, chacune un peu plus grande que celle de devant. Un long levier repose sur une came et est tenu à son bout lointain sur un montant. Une tige pend du milieu du levier et glisse dans un guide.",
  parts: {
    shaft: { name: "Arbre menant", note: "Il tourne tout le temps. La marque sombre sur son bout montre la rotation." },
    cams: { name: "Quatre cames", note: "Chacune est une plaque ronde avec une bosse. Les bosses sont de tailles différentes. Tout l’ensemble glisse le long de l’arbre." },
    key: { name: "Clavette coulissante", note: "Une longue bande le long de l’arbre. Elle fait tourner les cames avec l’arbre, tout en leur permettant de glisser. Regarde-la tourner." },
    lever: { name: "Levier", note: "Tenu par une cheville à son bout droit. Son bout gauche repose sur la came qui est alignée avec lui." },
    rod: { name: "Tige de tiroir", note: "Elle pend du milieu du levier et glisse de haut en bas dans un guide. Elle commande le tiroir." }
  },
  controls: { cam: { label: "Came utilisée", options: { "0": "La plus petite", "1": "Petite", "2": "Grande", "3": "La plus grande" } } },
  readouts: { lift: "Levée du levier", rod: "Course de la tige" },
  how: [
    "L’arbre tourne. Chaque came tourne avec lui, et chacune a une bosse. Quand une bosse arrive en haut, elle pousse vers le haut le bout gauche du levier. Quand la bosse est passée, le levier retombe.",
    "La tige du tiroir pend du milieu du levier, donc elle monte et descend avec le levier, mais seulement environ moitié moins loin. Seule compte la came qui est alignée avec le levier. Les autres tournent à côté sans le toucher.",
    "Essaie La plus petite, puis La plus grande. Regarde l’ensemble de cames glisser, puis regarde le levier et la tige. Une plus grosse bosse donne une course plus longue."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le nombre de cames, leurs tailles et la forme de chaque bosse ont été inventés. Le montant de la cheville du levier, le guide de la tige, le mur du palier derrière l’arbre et le socle ont été ajoutés pour le tenir. Brown dessine le levier de côté. Ici le bout du levier est un petit pied pointu, et la hauteur du levier est calculée exactement d’après le bord de la came dessous. Quand une grosse bosse monte à côté du pied, elle soulève le levier par sa barre. La longue clavette le long de l’arbre est dessinée pour montrer comment les cames glissent tout en tournant avec l’arbre.",
  text: "Un mouvement de tiroir pour faire travailler la vapeur en détente. La série de cames de courses variées est mobile dans le sens de la longueur de l’arbre, de sorte que l’une ou l’autre peut agir sur le levier auquel la tige du tiroir est reliée. Un mouvement plus grand ou plus petit du tiroir est produit selon qu’une came de plus grande ou de plus petite course se trouve en face du levier."
});
