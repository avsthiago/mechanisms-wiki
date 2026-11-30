M507.tr(388, {
  title: "Rouleaux d’entraînement d’une raboteuse",
  lede: "Une planche est tirée à travers une raboteuse entre deux rouleaux. Le rouleau lisse en dessous la soutient. Le rouleau denté au-dessus mord dedans et la pousse.",
  alt: "Une longue planche entre deux rouleaux. Le rouleau du bas est gros et lisse. Le rouleau du haut a des dents sur sa jante et appuie sur le dessus de la planche.",
  parts: {
    lower: { name: "Rouleau lisse", note: "Un gros rouleau lisse sous la planche. La machine le fait tourner et il porte la planche vers l’avant. Regarde la bande rouge sur sa face." },
    upper: { name: "Rouleau denté", note: "Un rouleau plus petit avec des dents. Il appuie sur la planche et ses dents mordent le bois. C’est la planche qui le fait tourner." },
    board: { name: "Planche", note: "Le bois qu’on fait avancer. Elle va vers la droite. La marque rouge sur sa face voyage avec elle." }
  },
  controls: { t: { label: "Épaisseur de la planche", options: { "16": "Mince", "28": "Moyenne", "44": "Épaisse" } } },
  readouts: { bd: "Planche", lo: "Rouleau lisse", up: "Rouleau denté" },
  how: [
    "La planche glisse vers la droite entre les deux rouleaux. Le rouleau lisse tourne dans le sens des aiguilles d’une montre sous elle. Le rouleau denté tourne dans l’autre sens au-dessus. Les deux rouleaux touchent la planche.",
    "Le rouleau lisse est entraîné, donc il pousse la planche en frottant contre elle. Les dents du rouleau du haut s’enfoncent dans le bois, donc elles ne peuvent pas glisser. La planche fait tourner le rouleau denté. Le rouleau denté est plus petit, donc il tourne plus vite que le lisse.",
    "Essaie une planche mince, puis une épaisse. Le rouleau du haut monte sur la planche épaisse, donc il appuie toujours sur le bois. Les vitesses des rouleaux ne changent pas."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown, qui ne montre que les rouleaux et la planche. Les flasques qui tiennent les arbres ont été ajoutées, et le ressort ou le poids qui presse le rouleau denté vers le bas est omis. Ici, les dents ne font que toucher la planche. Dans une vraie machine, elles s’enfoncent un peu. La planche est dessinée longue et les marques dessus montrent qu’elle avance.",
  values: {},
  text: "Mouvement d’avance de la raboteuse de Woodworth, un rouleau lisse de support et un rouleau denté du dessus."
});
