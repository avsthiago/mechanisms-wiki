M507.tr(370, {
  title: "Mouvement pour polir un miroir",
  lede: "Une machine qui frotte un miroir sur un lit de polissage selon un dessin toujours changeant. Une manivelle fait osciller une longue barre, et le miroir est porté par la barre. Un cliquet, un petit crochet qui pousse une dent, fait tourner un peu le miroir à chaque tour, donc deux passes ne frottent jamais de la même façon.",
  alt: "Vu de dessus : une manivelle sous un rail fixe du haut fait osciller le haut d’une longue barre, dont le bout du bas glisse entre deux chevilles sur un rail du bas. Sous la barre, une roue à rochet porte un miroir carré posé sur un lit de polissage clair. Un levier et un cliquet à côté de la roue sont actionnés par une tige venant d’un disque sur l’arbre de la manivelle. Une ligne sombre sur le lit montre le chemin d’un point rouge du miroir.",
  parts: {
    crank: { name: "Manivelle et poignée", note: "Elle est tournée par la poignée du dessus. Dessous, un bras entraîne la barre et un disque décentré, appelé excentrique, actionne le cliquet." },
    bar: { name: "Longue barre", note: "Son haut est articulé à la manivelle. Son bout du bas glisse entre deux chevilles, donc la barre glisse et oscille à la fois." },
    ratchet: { name: "Roue à rochet", note: "Une roue à dents de scie sur un axe sous la barre. Le miroir y est fixé." },
    click: { name: "Cliquet et levier", note: "Un levier portant un cliquet, actionné par une tige venant de l’excentrique. Une fois par tour, le cliquet fait avancer la roue d’une dent." },
    mirror: { name: "Miroir", note: "Il est posé face vers le bas sur le lit de polissage. Regarde le point rouge : son chemin est tracé sur le lit." },
    bed: { name: "Lit de polissage", note: "Un lit plat couvert de tissu et de poudre à polir. Il reste immobile pendant que le miroir frotte dessus." }
  },
  controls: { teeth: { label: "Dents de la roue" } },
  readouts: { n: "Passes", turn: "Miroir tourné" },
  viewLabels: { front: "Vue de dessus, comme sur le dessin" },
  how: [
    "Tourne la poignée et le haut de la barre décrit un cercle. Le bout du bas ne peut que glisser entre les deux chevilles. La barre glisse donc d’avant en arrière et oscille de côté en même temps, et le miroir frotte le lit en une longue boucle.",
    "Si c’était tout, le miroir suivrait la même boucle pour toujours. Mais l’excentrique tire le levier du cliquet d’avant en arrière une fois par tour. À chaque poussée, le cliquet fait avancer la roue à rochet d’une dent. Le miroir tourne avec elle, donc la boucle suivante frotte sous un nouvel angle.",
    "Regarde la ligne sur le lit se remplir autour du milieu. Essaie 12 dents, puis 20. Moins de dents donne un plus grand tour à chaque passe, donc le dessin revient plus vite."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Les montants sous les rails, le lit de polissage, les dimensions et le nombre de dents ont été inventés. L’excentrique est dessiné gros, son centre près du bouton de manivelle, pour que le cliquet oscille juste au-delà d’une dent. Les chevilles laissent un peu de jeu à la barre, et la barre est montrée centrée entre elles. Rien ne retient la roue entre les poussées, sauf le frottement du miroir sur le lit.",
  values: {},
  text: "Mouvement pour polir les miroirs, dont le frottement doit être aussi varié que possible. La poignée fait tourner la manivelle à laquelle sont reliées la longue barre et la roue à rochet qui y est attachée. Le miroir est fixé rigidement à la roue à rochet. La longue barre, qui est guidée par des chevilles du rail du bas, a à la fois un mouvement longitudinal et un mouvement oscillant, et la roue à rochet est amenée à tourner par intermittence par un cliquet actionné par un excentrique placé sur l’arbre de la manivelle ; le miroir a donc un mouvement composé."
});
