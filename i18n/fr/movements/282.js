M507.tr(282, {
  title: "Barre à fente, secteur et crémaillères",
  lede: "Un disque qui tourne fait osciller de côté une longue barre verticale. Son bas fait glisser une barre dentée d’avant en arrière. Son haut tire une corde qui soulève et abaisse un poids. Une seule rotation régulière donne deux va-et-vient à la fois.",
  alt: "Un bâti de deux montants avec une pièce courbe en haut. Devant, une longue barre articulée près du bas a une fente. Une cheville sur un disque, derrière elle, circule dans la fente. Les dents d’un éventail au bas de la barre engrènent avec une barre dentée posée en travers du pied du bâti. Une corde partant du haut de la barre passe sur une poulie à droite et va à un poids suspendu.",
  parts: {
    disc: { name: "Disque", note: "Il tourne régulièrement sur son arbre. Il a trois trous pour sa cheville, à des distances différentes du centre." },
    pin: { name: "Cheville", note: "Elle dépasse du disque et monte et descend dans la fente de la barre en tournant. Regarde-la pousser la barre de côté." },
    bar: { name: "Barre à fente", note: "Elle oscille sur une cheville près de son pied. L’éventail de dents au bas de la barre s’appelle un secteur. Une cheville près du haut circule dans la fente courbe du bâti pour la stabiliser." },
    rack: { name: "Barre dentée", note: "Une barre avec des dents sur le dessus, appelée crémaillère. Le secteur roule sur elle et la fait glisser d’avant en arrière dans ses guides." },
    weight: { name: "Corde et poids", note: "La corde est attachée au haut de la barre. Quand la barre s’incline en s’éloignant de la poulie, le poids monte, et quand elle revient, le poids descend." }
  },
  controls: { r: { label: "Trou de la cheville", options: { "30": "Intérieur", "45": "Milieu", "60": "Extérieur" } } },
  readouts: { tilt: "Barre", rack: "Crémaillère" },
  how: [
    "La cheville du disque décrit un cercle. Elle est dans une longue fente de la barre, donc elle peut glisser le long de la barre mais pas en travers. Chaque fois qu’elle se déplace d’un côté, elle pousse la barre avec elle. La barre oscille d’avant en arrière sur la cheville près de son pied.",
    "Les deux bouts de la barre vont en sens contraires. Quand le haut penche à gauche, l’éventail de dents du bas se déplace vers la droite et fait rouler la crémaillère vers la droite. En même temps, le haut tire la corde loin de la poulie et le poids monte. Le haut est bien plus loin du pivot que les dents, donc il va bien plus loin.",
    "Le disque tourne tout le temps à la même vitesse, mais la barre non. Elle va le plus vite quand la cheville passe au milieu et ralentit jusqu’à s’arrêter à chaque bout. Essaie le trou intérieur, puis l’extérieur, et compare la course de la crémaillère et du poids."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Les rails qui portent l’arbre du disque et le pivot de la barre, les guides de la crémaillère et le support de la poulie sont inventés. Brown ne montre qu’un seul trou de cheville dans le disque ; les deux autres ont été ajoutés pour la commande. La fente courbe en haut du bâti est lue comme un guide pour une cheville de la barre. Le poids pend un peu plus bas que dessiné pour ne jamais atteindre la poulie.",
  values: {},
  text: "Par la révolution du disque dans lequel est fixée une cheville qui travaille dans une fente de la barre verticale tournant sur un centre près du bas, les deux bouts de la barre sont amenés à se déplacer, le secteur denté produisant un mouvement rectiligne alternatif dans la barre horizontale du bas, et aussi un mouvement perpendiculaire alterné du poids."
});
