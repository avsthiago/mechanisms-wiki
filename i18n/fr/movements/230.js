M507.tr(230, {
  title: "Deux manivelles à angle droit",
  lede: "Deux arbres tournent ensemble parce que de longues barres relient leurs manivelles. Il y a deux paires de barres, décalées d’un quart de tour. Quand une paire ne tire pas, l’autre paire tire de toute sa force, donc les arbres ne se bloquent jamais.",
  alt: "Deux arbres parallèles, l’un au-dessus de l’autre. Chacun a une manivelle au bout éloigné et un disque au bout proche. Une longue barre relie les deux manivelles et une seconde barre relie les deux disques.",
  parts: {
    drive: { name: "Arbre moteur", note: "L’arbre du haut. Il porte une manivelle au bout éloigné et un disque au bout proche." },
    driven: { name: "Arbre mené", note: "L’arbre du bas. Il est tourné par les barres et reste toujours en phase avec celui du haut." },
    link: { name: "Barres de liaison", note: "Une barre relie les deux manivelles éloignées et une relie les deux disques. Chaque barre reste droite et glisse en cercle." },
    pin: { name: "Boutons de manivelle", note: "Ils relient les barres aux manivelles et aux disques. Regarde-les tourner avec un quart de tour d’écart." }
  },
  controls: { ang: { label: "Angle entre les deux paires", unit: "°", presets: { 90: "Angle droit", 45: "À mi-chemin", 0: "Même angle" } } },
  readouts: { far: "La barre éloignée tire", near: "La barre proche tire" },
  how: [
    "Regarde les deux longues barres. Les manivelles ont la même longueur et les barres sont aussi longues que l’écart entre les arbres. Chaque barre reste donc droite en tournant, et l’arbre du bas tourne exactement avec celui du haut.",
    "Une barre ne peut pas faire tourner une manivelle quand la manivelle pointe droit le long d’elle. C’est un point mort. La manivelle éloignée et le disque proche sont décalés d’un quart de tour. Quand une barre est à un point mort, l’autre tire de toute sa force. Les indications montrent avec quelle force chaque barre peut tirer.",
    "Essaie le curseur d’angle. À angle droit, les deux indications se relaient, et l’une est toujours forte. Mets l’angle sur Même angle et les deux tombent à rien en même temps. C’est pourquoi Brown n’a pas besoin d’un lourd volant pour faire passer les arbres au point mort."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown dessine les arbres en l’air, donc aucun palier n’est dessiné. Les deux longues barres sont montrées comme des barres plates devant les manivelles et les disques. Toutes les dimensions ont été inventées. Les indications de traction montrent quelle part de chaque manivelle est de côté par rapport à sa barre, en pourcentage de son maximum. Brown ne montre que l’angle droit, et le curseur a été ajouté.",
  values: {},
  text: "Mouvement circulaire en mouvement du même genre. Les bielles sont disposées de telle sorte que, lorsqu’une paire de barres reliées passe le point mort, ou se trouve à l’extrémité de sa course, l’autre est à angle droit ; un mouvement continu est ainsi assuré sans volant."
});
