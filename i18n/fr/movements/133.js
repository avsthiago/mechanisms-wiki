M507.tr(133, {
  title: "Presse à secteur",
  lede: "Un petit engrenage tourne. Ses dents entraînent une roue dentée plus grande, appelée secteur, qui oscille autour de son arbre. Une longue tige relie le secteur à un bloc plat au-dessus, appelé plateau, et le pousse vers le haut et vers le bas. Une presse comme celle-ci écrase avec une grande force.",
  alt: "Deux grands montants se dressent sous un chapeau, avec un bloc plat suspendu entre eux. Au pied du bâti, une roue dentée en forme d’éventail tourne sur un arbre. Un petit engrenage s’engrène avec ses dents, et une longue tige relie l’éventail au bloc.",
  parts: {
    crank: { name: "Pignon", note: "Un petit engrenage. Ses dents poussent sur les dents du secteur." },
    sector: { name: "Secteur denté", note: "Une grande roue avec des dents sur une partie seulement de son bord. Il oscille d’avant en arrière et porte le bout du bas de la tige." },
    rod: { name: "Bielle", note: "Une longue barre. Son pied est goupillé au secteur et son haut est goupillé au plateau, donc elle pousse le plateau vers le haut et le tire vers le bas." },
    platen: { name: "Plateau", note: "Le bloc plat qui presse. Il glisse tout droit de haut en bas entre les montants. Regarde-le." }
  },
  controls: { pin: { label: "Pignon", options: { small: "Petit", mid: "Moyen", large: "Grand" } } },
  readouts: { c: "Pignon", p: "Plateau" },
  how: [
    "Le petit engrenage, appelé pignon, oscille d’avant en arrière, et ses dents poussent les dents du secteur. Le secteur oscille autour de son arbre. La tige est goupillée près du bord du secteur, donc elle monte et descend quand le secteur oscille.",
    "La tige soulève le plateau quand le secteur oscille dans un sens et le fait redescendre quand il revient. Le secteur est beaucoup plus grand que le pignon, donc le pignon tourne de nombreuses fois pour un balancement du secteur. Un tour long et facile du pignon donne une poussée courte et forte.",
    "Essaie Petit, puis Moyen, puis Grand. Le secteur oscille de la même amplitude chaque fois. Regarde de combien le pignon doit tourner."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le bâti, la plaque du fond et le socle, les dimensions et le nombre de dents ont été inventés. Brown ne dessine aucune pièce sous le plateau, donc aucune n’est montrée. Brown montre une manivelle à main sur l’arbre du pignon ; elle est laissée de côté ici. Le pignon oscille d’avant en arrière pour que le secteur puisse osciller. Le choix de la taille du pignon a été ajouté pour montrer ce qu’il change.",
  text: "Un mouvement simple de presse est donné par la manivelle à main sur l’arbre du pignon ; le pignon communique le mouvement au secteur denté, qui agit sur le plateau au moyen de la tige qui le relie à celui-ci."
});
