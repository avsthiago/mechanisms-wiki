M507.tr(180, {
  title: "Serre-joint d’établi simple",
  lede: "Une mâchoire courbe tourne sur une vis à côté d’une bande fixe. Pousse une planche vers le bas entre elles et la planche fait tourner la mâchoire en la touchant. La mâchoire serre alors la planche contre la bande et la tient immobile.",
  alt: "Une haute bande fixe à gauche. À côté, une planche dressée. À droite, une mâchoire orange courbe en forme de crochet, tenue par une grosse vis ronde. Le bord intérieur de la mâchoire touche la planche.",
  parts: {
    drive: { name: "Pièce latérale fixe", note: "Une bande vissée sur l’établi. Elle ne bouge pas. La planche est pressée contre elle." },
    driven: { name: "Mâchoire courbe", note: "Elle ne peut que tourner sur sa vis. Son bord intérieur est courbe, donc elle se rapproche de la bande en tournant dans un sens. Regarde le point rouge." },
    out: { name: "Planche", note: "Le bois qui est tenu. La pousser vers le bas fait tourner la mâchoire. Une fois la mâchoire coincée contre elle, elle ne peut plus avancer." },
    crank: { name: "Vis de pivot", note: "Le seul point fixe de la mâchoire. La mâchoire tourne autour d’elle, et rien d’autre ne tient la mâchoire." }
  },
  controls: { wood: { label: "Planche", options: { thin: "Fine", mid: "Moyenne", thick: "Épaisse" } } },
  readouts: { depth: "Enfoncée", turn: "Tour de la mâchoire" },
  how: [
    "Pousse la planche vers le bas. Son coin du bas glisse le long du bord courbe de la mâchoire et la pousse. La mâchoire ne peut que tourner sur sa vis, donc elle s’écarte pour laisser passer la planche.",
    "Une fois la planche passée de la partie la plus étroite de la courbe, la mâchoire reste tournée et presse sur la planche, aidée par un léger ressort. Une planche plus épaisse fait plus tourner la mâchoire, et son bout du bas se rabat jusqu’à ce que la planche ne puisse plus descendre. Tirer la planche vers le haut fait tourner la mâchoire vers la bande, donc la prise devient plus serrée.",
    "Essaie la planche fine, puis l’épaisse. Regarde jusqu’où chacune entre avant d’être tenue, et de combien la mâchoire tourne."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown montre la bande, la mâchoire et la vis, vues du dessus. Le contour de la mâchoire est reproduit d’après le dessin. La planche, la plaque du fond, les choix d’épaisseur et la profondeur de la planche ont été inventés. La mâchoire a un léger ressort pour qu’elle repose contre la bande quand elle est vide. Le contact est calculé exactement d’après le contour de la mâchoire et les bords de la planche.",
  values: { " deg": " degrés" },
  text: "Ceci ne diffère du n° 174 que par le fait d’être composé d’un seul serre-joint pivotant travaillant avec une pièce latérale fixe."
});
