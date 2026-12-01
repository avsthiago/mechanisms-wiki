M507.tr(490, {
  title: "Appareil à gouverner d’un navire",
  lede: "Une roue à main fait tourner un tambour sur lequel une corde est enroulée. La corde passe autour de deux poulies de guidage jusqu’au bout d’un long levier sur le gouvernail. Tourner la roue fait pivoter le levier, et le gouvernail avec lui.",
  alt: "Vue en plan de l’appareil à gouverner d’un navire. Une roue à main vue par la tranche est sur un arbre avec un tambour à corde. La corde monte et descend vers deux poulies de guidage, puis vers le bout d’un long levier, la barre, qui pointe vers la tête du gouvernail à droite.",
  parts: {
    wheel: { name: "Roue à main et arbre", note: "Le timonier la tourne. L’arbre porte le tambour. Regarde la poignée rouge." },
    barrel: { name: "Tambour", note: "La corde y est enroulée. Tourner dans un sens enroule un bout et laisse sortir l’autre." },
    rope: { name: "Corde", note: "Une seule corde dont les deux bouts sont attachés à la barre. Les marques rouges indiquent dans quel sens elle bouge." },
    pulleys: { name: "Poulies de guidage", note: "Deux roues qui font tourner la corde au coin, pour qu’elle puisse tirer la barre de côté." },
    tiller: { name: "Barre", note: "Un long levier fixé en haut du gouvernail. Quand la corde tire son bout, le gouvernail tourne." }
  },
  controls: { k: { label: "Tambour", options: { "0.6": "Fin", "1": "Moyen", "1.3": "Épais" } } },
  readouts: { w: "Roue", r: "Gouvernail" },
  how: [
    "La roue fait tourner le tambour. Un bout de la corde s’enroule sur le tambour et l’autre s’en déroule. La corde va du tambour, autour d’une poulie de guidage, jusqu’au bout de la barre. L’autre bout passe autour de l’autre poulie jusqu’au même endroit.",
    "Donc quand une partie de la corde est tirée, l’autre est relâchée de la même longueur. Le bout tiré entraîne la barre vers sa poulie, et le gouvernail tourne. Tourne la roue dans l’autre sens et la barre revient.",
    "Un tambour épais prend plus de corde à chaque tour, donc le gouvernail pivote plus loin. Essaie Fin, puis Épais, et regarde la barre."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown, qui est une vue en plan, donc le modèle est posé à plat et vu de dessus. Brown ne montre pas comment il est tenu. Le sol, les montants sous les paliers et les poulies, le montant du gouvernail et les rayons de la roue sont inventés. La roue est tournée dans un sens puis dans l’autre, comme la roue d’un navire, donc la corde ne se termine jamais. La corde est considérée comme ne s’étirant pas.",
  values: { " turn": " tour" },
  text: "Appareil à gouverner ordinaire. Vue en plan. Sur l’arbre de la roue à main se trouve un tambour sur lequel est enroulée une corde qui passe autour des poulies de guidage et dont les bouts opposés sont attachés à la « barre » ou levier en haut du gouvernail ; en tournant la roue, un bout de la corde est enroulé et l’autre relâché, et la barre est déplacée dans un sens ou dans l’autre, selon le sens dans lequel la roue est tournée."
});
