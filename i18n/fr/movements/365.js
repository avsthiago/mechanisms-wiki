M507.tr(365, {
  title: "Barre entre des rouleaux croisés",
  lede: "Une barre ronde est serrée entre deux rouleaux qui se croisent en biais. Quand les rouleaux tournent, la barre avance et tourne sur elle-même en même temps. Faire avancer une barre ainsi lui donne un mouvement régulier en forme de vis, sans tailler de filet.",
  alt: "Une barre ronde verticale serrée entre deux longs rouleaux, l’un devant et l’autre derrière. Les rouleaux sont inclinés en sens contraires, si bien qu’ils se croisent comme un X étroit. Une marque rouge sur la barre montre qu’elle glisse et tourne.",
  parts: {
    front: { name: "Rouleau avant", note: "Un long rouleau pressé contre l’avant de la barre. Il est incliné, donc sa surface frotte la barre en biais." },
    back: { name: "Rouleau arrière", note: "Pressé contre l’arrière de la barre et incliné dans l’autre sens. Il tourne en sens inverse du rouleau avant, comme le font deux rouleaux qui pincent." },
    rod: { name: "Barre", note: "Elle n’est tenue que par les deux rouleaux. Regarde la marque rouge : elle monte ou descend et tourne en même temps." }
  },
  controls: { d: { label: "Inclinaison des rouleaux", presets: { "0": "À plat", "15": "Comme sur le dessin", "45": "Forte" } } },
  readouts: { v: "La barre glisse", w: "La barre tourne" },
  how: [
    "Les deux rouleaux tournent en sens opposés. À l’endroit où chacun touche la barre, sa surface se déplace à angle droit de son propre axe. Comme les axes sont inclinés, ce mouvement est en biais sur la barre.",
    "Une poussée en biais a deux parties. La partie vers le haut ou le bas fait glisser la barre. La partie de côté la fait rouler sur elle-même. Le rouleau avant pousse l’avant de la barre dans un sens et le rouleau arrière pousse l’arrière dans l’autre, donc les deux travaillent ensemble pour la faire tourner. La barre ne glisse sur aucun des rouleaux. Sa surface se déplace donc exactement comme celle des rouleaux, et la marque rouge suit un chemin en forme de vis.",
    "Le modèle fait tourner les rouleaux en sens inverse chaque fois que la barre arrive au bout de sa course. Essaie À plat, où la barre ne fait que glisser. Puis essaie Forte, où elle tourne vite et glisse lentement."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne montre que les rouleaux et la barre. Les supports inclinables, les montants et les pieds ont été inventés pour les tenir, et les dimensions aussi. De vrais rouleaux auraient besoin de ressorts pour serrer la barre et d’un entraînement pour les faire tourner. Ici les rouleaux repartent simplement en sens inverse à chaque bout de la course de la barre, pour qu’elle ne sorte jamais.",
  values: {},
  text: "Barre cylindrique placée entre deux rouleaux dont les axes sont obliques l’un par rapport à l’autre. La rotation des rouleaux produit dans la barre un mouvement longitudinal et un mouvement de rotation."
});
