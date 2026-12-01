M507.tr(455, {
  title: "Ancienne pompe rotative",
  lede: "Un tambour tourne dans une enveloppe ronde et porte deux clapets articulés, appelés soupapes. Chaque soupape balaie l’eau du tuyau du bas jusqu’au tuyau du haut. Un bloc fixe replie chaque soupape pour qu’elle puisse passer et recommencer.",
  alt: "Une enveloppe ronde dont le couvercle avant est retiré, avec un tuyau qui entre en bas et un tuyau qui sort en haut à droite. Au milieu, un tambour orange creux porte deux clapets verts courbes qui atteignent la paroi, un à gauche et un à droite. Un bloc jaune remplit l’espace entre le tambour et la paroi, en bas à droite.",
  parts: {
    case: { name: "Cylindre", note: "L’enveloppe ronde. Elle reste immobile. L’eau entre par le tuyau du bas et sort par le tuyau en haut à droite. Le couvercle avant est retiré pour que tu voies l’intérieur." },
    drum: { name: "Tambour", note: "La pièce du milieu. Elle tourne sur son arbre et porte les deux soupapes. Regarde sa bande rouge pour voir qu’il tourne." },
    valve: { name: "Soupapes", note: "Deux clapets courbes articulés sur le tambour. Chacun s’ouvre jusqu’à ce que son bord frotte la paroi, et pousse l’eau devant lui. L’un a un bord rouge à suivre." },
    block: { name: "Butée", note: "Un bloc fixe qui touche le tambour. Il empêche l’eau de glisser en arrière du tuyau du haut vers le tuyau du bas. Son dessus en pente replie chaque soupape à plat contre le tambour." }
  },
  closed: "Enveloppe",
  readouts: { rpm: "Tambour", valve: "Soupape rouge" },
  how: [
    "Regarde les deux soupapes vertes. Chacune est un clapet courbe articulé sur le tambour. Elle s’ouvre jusqu’à ce que son bord touche la paroi de l’enveloppe. Elle fonctionne alors comme une porte en travers de l’espace entre le tambour et la paroi.",
    "Le tambour tourne et chaque soupape pousse l’eau devant elle, montrée par des points bleus. L’eau monte du côté gauche, passe par-dessus et sort par le tuyau du haut. Derrière la soupape, l’espace grandit, et cela aspire de l’eau neuve par le tuyau du bas.",
    "Le bloc jaune remplit l’espace entre les deux tuyaux, donc l’eau ne peut pas refaire le tour. Mais la soupape doit le franchir. Suis la soupape rouge. Le dessus en pente du bloc la replie à plat dans un creux du tambour. Une fois le bloc passé, elle s’ouvre de nouveau et prend la charge suivante. Choisis Fermée pour voir la pompe comme elle est vue de l’extérieur."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le couvercle avant est retiré, et l’eau est dessinée en petites boules bleues pour que tu la voies bouger. Brown ne montre pas ce qui ouvre les soupapes, donc ici elles s’ouvrent simplement aussi loin que la paroi et le bloc le permettent. La pente exacte du bloc, le tambour creux avec son voile et son arbre, et toutes les dimensions sont inventés. Un peu d’eau entre le tuyau du haut et le bloc doit glisser devant la soupape quand elle se replie, et le modèle ne le montre pas.",
  values: { "shut": "fermée", "open": "ouverte", "half open": "à moitié ouverte" },
  text: "Ancienne pompe rotative. L’ouverture inférieure sert à l’entrée de l’eau, et la supérieure à la sortie. La partie centrale tourne avec ses soupapes, qui s’ajustent exactement à la surface intérieure du cylindre extérieur. La saillie visible sur le côté inférieur du cylindre est une butée qui ferme les soupapes quand elles arrivent à cet endroit."
});
