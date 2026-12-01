M507.tr(104, {
  title: "Vis sans fin, roue et chariot",
  lede: "Une longue vis, appelée vis sans fin, repose en travers du haut d’un engrenage. Tourne la vis et l’engrenage tourne lentement. Tourne plutôt l’engrenage et il avance le long de la vis, emportant son chariot avec lui. C’est ainsi que les tours déplacent un outil de coupe par petits pas précis.",
  alt: "Une longue vis horizontale tenue aux deux bouts. En dessous, une roue dentée avec une dent rouge se tient sur un montant vertical. Le montant est fixé à un bloc qui peut glisser le long d’un long banc marqué de petits traits.",
  parts: {
    screw: { name: "Vis sans fin", note: "Une longue vis avec un volant à main à un bout. Son filet se loge dans les creux entre les dents de la roue à vis sans fin." },
    wheel: { name: "Roue à vis sans fin", note: "Un engrenage sous la vis sans fin. Regarde la dent rouge pour voir de combien il a tourné." },
    slide: { name: "Chariot", note: "Un bloc avec un montant qui tient la roue. Il roule le long du banc. Le repère rouge montre où il se trouve sur les marques." }
  },
  controls: { drive: { label: "Tour", options: { screw: "La vis sans fin", wheel: "La roue à vis sans fin" } } },
  readouts: { in: "Vis sans fin", wh: "Roue à vis sans fin", sl: "Chariot" },
  speed: { label: "Vitesse de rotation" },
  values: { " turns": " tours" },
  how: [
    "Tourne la vis sans fin. Son filet glisse de côté sous la roue, et chaque filet pousse une dent. La roue tourne, mais d’une seule dent à chaque tour de la vis. Le chariot ne bouge pas.",
    "Tourne maintenant la roue à la place. La vis ne peut pas tourner, donc la roue doit grimper le long de son filet, comme un engrenage qui roule sur une crémaillère. Le chariot l’accompagne. Un tour complet de la roue fait avancer le chariot de la longueur de sa jante.",
    "Essaie de tourner la vis, puis la roue, et regarde à chaque fois le chariot et la dent rouge. Quand le chariot arrive au bout de la vis, la rotation repart dans l’autre sens."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le banc, les deux montants qui tiennent la vis sans fin, le volant à main, les marques sur le banc, les dimensions et le nombre de dents sont inventés. Brown ne dit pas quelle pièce est tenue immobile ; ici, le chariot est tenu quand la vis tourne, et la vis est tenue quand la roue tourne. La roue a de simples dents droites, comme sur le dessin. Une vraie roue a des dents inclinées et creusées.",
  text: "Ici, un mouvement de rotation est donné à la roue par la rotation de la vis, ou bien un mouvement rectiligne au chariot par la rotation de la roue. Employé dans les tours à fileter et les tours à chariot."
});
