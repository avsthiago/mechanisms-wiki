M507.tr(320, {
  title: "Remontage à chaîne sans fin",
  lede: "Le poids d’une horloge pend dans une boucle formée d’une seule corde sans fin. Tu peux tirer la corde pour remonter le poids, et le poids continue de faire marcher l’horloge pendant ce temps. L’horloge ne s’arrête donc jamais et ne perd pas de temps pendant le remontage.",
  alt: "Deux roues côte à côte sur la platine d’une horloge, chacune avec une poulie à corde devant. Une corde sans fin pend par-dessus les deux. Un gros poids pend dans une boucle de la corde sur une poulie, et un petit poids pend dans l’autre boucle. La poulie de gauche a une roue à rochet dentée et un cliquet.",
  parts: {
    going: { name: "Roue de marche", note: "La roue de droite. Elle fait marcher les aiguilles de l’horloge, donc elle ne doit jamais s’arrêter. Sa poulie est rugueuse, donc la corde ne peut pas glisser. Regarde le rayon rouge." },
    ratchet: { name: "Poulie à rochet", note: "La poulie de gauche, avec une roue dentée sur sa face. Elle ne peut tourner que dans un sens, celui qui remonte le poids." },
    click: { name: "Roue de sonnerie et cliquet d’arrêt", note: "La roue de gauche et le cliquet d’arrêt qu’elle porte, un petit crochet. Il tombe dans les dents du rochet, donc le gros poids ne peut pas faire tourner la poulie de gauche." },
    rope: { name: "Corde sans fin", note: "Une seule corde jointe en boucle. Regarde les marques rouges pour voir dans quel sens elle court." },
    big: { name: "Gros poids", note: "Le poids qui fait marcher l’horloge. Il pend à une poulie dans la boucle de droite de la corde." },
    small: { name: "Petit poids", note: "Juste assez lourd pour garder la corde tendue sur les poulies." }
  },
  readouts: { g: "Roue de marche", p: "Poulie à rochet", h: "Gros poids" },
  speed: { label: "Roue de marche" },
  how: [
    "Le gros poids pend dans une boucle de corde. Un côté de cette boucle monte par-dessus la poulie de la roue de marche. L’autre côté monte par-dessus la poulie à rochet. Le cliquet d’arrêt bloque la poulie à rochet, donc seule la roue de marche peut céder. Le poids descend lentement et fait tourner la roue de marche.",
    "Pour remonter, une main tire la corde vers le bas à l’extrême gauche. La poulie à rochet tourne dans le sens libre, et ses dents glissent sous le cliquet d’arrêt. La corde est tirée vers le haut par-dessus elle, et le gros poids monte. Le petit poids descend pour reprendre la corde. La corde qui passe sur la roue de marche n’est jamais touchée, donc le poids tire dessus tout le temps.",
    "Regarde les valeurs affichées quand le modèle se remonte de temps en temps. La vitesse de la roue de marche ne change jamais, même quand le gros poids monte. Essaie une roue de marche plus rapide et regarde le remontage revenir plus souvent."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La main qui tire la corde est omise ; la corde court simplement quand on la tire. Le rouage de l’horloge, le pendule et le rouage de sonnerie sont omis, donc la roue de sonnerie reste immobile. Le cliquet d’arrêt est monté sur la roue de sonnerie, comme Brown le suggère. Les deux cordes qui se croisent courent sur deux couches pour ne pas frotter. La platine, les dimensions, le nombre de dents et la course du poids sont inventés.",
  text: "Chaîne sans fin, remontage à force maintenue sur le barillet de marche, pour garder une horloge en marche pendant le remontage, opération pendant laquelle l’action du poids ou du ressort moteur est retirée du barillet. La roue de droite est la « roue de marche », et celle de gauche la « roue de sonnerie ». P est une poulie fixée à la grande roue de la partie de marche, et rendue rugueuse pour empêcher une corde ou une chaîne qui y est suspendue de glisser. Une poulie semblable est montée sur un autre arbre p, qui peut être l’arbre de la grande roue de la partie de sonnerie, et attachée par un rochet et un cliquet à cette roue, ou au bâti de l’horloge s’il n’y a pas de partie de sonnerie. Les poids sont suspendus comme on le voit, le petit étant seulement assez grand pour garder la corde ou la chaîne sur les poulies. Si la partie b de la corde ou de la chaîne est tirée vers le bas, la poulie à rochet court sous le cliquet, et le grand poids est tiré vers le haut par c, sans retirer du tout sa pression de la roue de marche."
});
