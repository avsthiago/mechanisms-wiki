M507.tr(42, {
  title: "Engrenages inclinés sur arbres croisés",
  lede: "Deux roues dentées transmettent la rotation entre des arbres qui se croisent en formant un angle, l’un au-dessus de l’autre. La roue du haut a des dents inclinées. L’inclinaison aligne ses dents avec celles de la roue du bas, même si les deux arbres pointent dans des directions différentes.",
  alt: "Une roue à dents inclinées sur un arbre couché, vue de profil, repose sur une roue à dents droites. L’arbre de la roue du bas est couché aussi mais pointe en biais, donc on voit plus de son côté. Chaque arbre est tenu entre deux montants. Une dent de la roue du haut est rouge.",
  parts: {
    drive: { name: "Roue motrice", note: "La roue du haut. Ses dents sont taillées en biais, comme une partie de filet de vis." },
    driven: { name: "Roue entraînée", note: "La roue du bas, sur un arbre qui pointe dans une autre direction. Ses dents sont alignées avec les dents inclinées là où les deux se rencontrent." },
    tooth: { name: "Dent marquée", note: "Une dent inclinée peinte en rouge. Regarde-la descendre et glisser sur les dents du bas." }
  },
  controls: { angle: { label: "Les arbres se croisent à", options: { half: "Un demi-angle droit", right: "Un angle droit" } } },
  readouts: { in: "Motrice", out: "Entraînée" },
  how: [
    "La roue du haut tourne sur un arbre couché. Ses dents sont taillées en biais. La roue du bas est sur un arbre qui pointe dans une autre direction. Là où les deux se rencontrent, les dents inclinées sont alignées avec celles du bas, donc elles s’emboîtent.",
    "Quand la roue du haut tourne, chaque dent inclinée pousse une dent du bas et glisse sur elle en même temps. Les deux ne se touchent qu’en un petit point, donc cette transmission convient aux charges légères. La règle est simple. L’inclinaison des dents du haut plus l’inclinaison des dents du bas est égale à l’angle entre les arbres.",
    "Avec les arbres à un demi-angle droit, les dents du bas sont droites, donc l’inclinaison du haut fait tout. Essaie Un angle droit. Maintenant la roue du bas a aussi des dents inclinées, et les deux inclinaisons font ensemble un angle droit."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown, qui montre une roue à dents inclinées au-dessus d’une roue à dents droites sur un arbre en biais. Les montants, le socle, les tailles, les angles et le nombre de dents ont été inventés. La paire à angle droit a été ajoutée pour montrer comment les inclinaisons s’additionnent.",
  values: {},
  text: "Différentes sortes d’engrenages pour transmettre le mouvement de rotation d’un arbre à un autre disposé obliquement par rapport au premier."
});
