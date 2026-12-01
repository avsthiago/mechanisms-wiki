M507.tr(459, {
  title: "Élévateur de puits à vent",
  lede: "Une roue à vent fait tourner une vis suspendue entre deux roues dentées. La vis entraîne une roue à la fois, donc un seau est remonté pendant que l’autre descend. Chaque seau qui arrive en haut heurte un levier, qui fait basculer la vis vers l’autre roue et renvoie les seaux dans l’autre sens.",
  alt: "Une roue à vent plate au sommet d’un arbre vertical. Plus bas, l’arbre porte une vis suspendue entre deux roues garnies de chevilles sur leur pourtour. Une corde passe sur une poulie derrière chaque roue et tient un seau à chaque bout, l’un près du haut à côté d’une auge et l’autre au fond d’un puits. Sous la vis, un levier à trois bras pivote sous un petit bloc coulissant qui tient le bout inférieur de la vis.",
  parts: {
    wind: { name: "Roue à vent et vis", note: "Le vent fait tourner la roue plate en haut, toujours dans le même sens. Son arbre porte une vis, aussi appelée vis sans fin. Un joint lâche au-dessus de la vis laisse son bout inférieur osciller un peu vers la gauche ou la droite." },
    wheel: { name: "Roues à vis sans fin", note: "Deux roues à chevilles, une de chaque côté de la vis. La vis pousse les chevilles de celle contre laquelle elle s’appuie. Une poulie est fixée derrière chaque roue. Regarde les marques rouges." },
    bucket: { name: "Seaux et corde", note: "Une corde passe sur les deux poulies avec un seau à chaque bout. Quand un seau monte, l’autre doit descendre." },
    tappet: { name: "Taquet", note: "Un levier à trois bras. Un seau qui monte soulève un des bras latéraux. Le bras supérieur, lourd, bascule alors de l’autre côté et pousse la marche. Regarde sa cheville rouge." },
    step: { name: "Marche coulissante", note: "Un petit bloc qui tient le bout inférieur de la vis. Il coulisse à gauche ou à droite, et fait passer la vis d’une roue à l’autre." }
  },
  speed: { label: "Roue à vent" },
  readouts: { rpm: "Roue à vent", drive: "La vis entraîne", h: "Seau de gauche" },
  how: [
    "Regarde la vis entre les deux roues orange. Elle penche vers l’une d’elles, et son filet pousse les chevilles de cette roue vers le bas. La roue fait tourner sa poulie et enroule la corde. Un seau monte plein et l’autre descend vide.",
    "Près du haut, le seau s’accroche à un crochet, bascule et se vide dans l’auge. Il soulève aussi un bras du levier jaune, appelé taquet. Quand le bras supérieur lourd du taquet passe la verticale, il tombe de l’autre côté. Sa cheville rouge pousse la marche violette, et la vis bascule vers l’autre roue.",
    "La roue à vent ne change jamais de sens. Mais la vis pousse maintenant vers le bas les chevilles de l’autre roue, du côté opposé de la corde, donc la corde repart dans l’autre sens. Regarde le taquet chaque fois qu’un seau arrive. Rends ensuite le vent plus fort avec le curseur de vitesse et vois les seaux changer de sens plus tôt."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne montre ni le puits, ni comment le seau bascule, ni comment le taquet termine son mouvement une fois que la vis l’a lâché. Ici, un crochet sur chaque auge fait basculer le seau, le bras supérieur du taquet est lourd et tombe de son propre poids, et sa cheville a un peu de jeu dans la marche. La vis pousse aussi un peu une roue quand elle glisse entre deux chevilles. Le puits, les auges, le panneau du fond, le nombre de chevilles et toutes les dimensions sont inventés.",
  values: { "left": "gauche", "right": "droite", "none": "aucune" },
  text: "Élévateur alternatif pour puits. La partie supérieure représente une roue à vent horizontale sur un arbre qui porte un filet en spirale. L’accouplement de ce dernier permet une petite oscillation, afin qu’il agisse sur une seule roue à vis sans fin à la fois. Derrière les roues à vis sans fin se trouvent des poulies sur lesquelles passe la corde qui porte un seau à chaque extrémité. Au centre se trouve un taquet oscillant, contre lequel le seau vient frapper en montant, et qui, au moyen d’un bras situé dans la marche où la spirale et l’arbre sont soutenus, fait passer la spirale d’une roue à l’autre, de sorte que le seau qui a déversé son eau est descendu et que l’autre est remonté."
});
