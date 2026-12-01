M507.tr(413, {
  title: "Engrenage à friction réglable",
  lede: "Deux roues sans dents s’entraînent en frottant l’une sur l’autre. La roue du haut a un bord en caoutchouc serré entre deux plaques de métal. Serre l’écrou et le caoutchouc gonfle dans la gorge en dessous, donc il adhère mieux.",
  alt: "Vue de profil : une grande roue à profonde gorge en V avec une manivelle, et au-dessus une roue plus petite dont le bord en V en caoutchouc se loge dans cette gorge. Le caoutchouc est tenu entre deux plaques de métal par un écrou au bout de l’arbre du haut. Les deux arbres vont jusqu’à un montant à droite.",
  parts: {
    low: { name: "Roue à gorge", note: "Tournée par la manivelle. Son bord a une profonde gorge en V. Regarde sa bande rouge." },
    plates: { name: "Plaques et arbre du haut", note: "Deux plaques de métal tiennent le disque de caoutchouc. Celle de droite est fixée à l’arbre ; celle de gauche coulisse. Regarde la bande rouge sur la plaque de gauche." },
    rubber: { name: "Disque de caoutchouc", note: "Un disque de caoutchouc au bord en V. Serré par les côtés, il s’amincit et s’élargit, donc le bord s’enfonce plus profondément dans la gorge." },
    nut: { name: "Écrou", note: "Vissé au bout de l’arbre du haut. Le tourner pousse la plaque de gauche vers l’intérieur et serre le caoutchouc." }
  },
  controls: { nut: { label: "Écrou serré", presets: { "0": "Desserré", "1": "À moitié", "2": "À fond" }, unit: " tours" } },
  readouts: { a: "Roue à gorge", b: "Roue en caoutchouc", s: "Glissement" },
  how: [
    "Tourne la manivelle et la roue à gorge tourne. Le bord en caoutchouc de la roue du haut est dans sa gorge. Le frottement entre les deux transmet la rotation vers le haut, et la roue du haut tourne dans l’autre sens.",
    "La roue du haut entraîne une machine, et cette machine résiste. Si le caoutchouc n’appuie que légèrement sur les côtés de la gorge, il ne peut pas supporter cette charge. Il glisse et la roue du haut tourne plus lentement qu’elle ne devrait. Serrer l’écrou comprime le caoutchouc entre les plaques. Il s’élargit, se coince plus fort dans le V, et adhère.",
    "Essaie Desserré, puis À moitié, puis À fond, et regarde la valeur du glissement. Puis augmente la vitesse : à moitié, l’adhérence tient quand c’est lent et glisse quand c’est rapide."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown montre la roue du haut coupée en deux. Ici, elle est montrée entière pour que tu la voies tourner. Le montant, le socle, les tailles et l’angle du V ont été inventés. La force avec laquelle le caoutchouc adhère et celle avec laquelle la machine résiste ont aussi été inventées, choisies pour que le glissement soit facile à voir. Le caoutchouc est dessiné rond sur tout le tour. En réalité, il s’aplatirait un peu là où il appuie dans la gorge.",
  text: "Engrenage à friction réglable breveté de J. W. Howlett. C’est un perfectionnement de celui qui est montré au n° 45 de ce tableau. La roue du haut, A, montrée en coupe, est composée d’un disque de caoutchouc à bord en V, serré entre deux plaques de métal. En vissant l’écrou, B, qui maintient les pièces ensemble, on fait dilater radialement le disque de caoutchouc, et on peut produire une plus grande force de traction entre les deux roues."
});
