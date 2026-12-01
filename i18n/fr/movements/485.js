M507.tr(485, {
  title: "Moulin à vent ordinaire",
  lede: "Le vent souffle droit sur le moulin, pourtant les ailes tournent. Elles le peuvent parce que chaque aile est inclinée.",
  alt: "Moulin à vent en tour avec quatre ailes en treillis sur un arbre horizontal. Des traits montrent le vent qui souffle sur la face des ailes.",
  parts: {
    sails: { name: "Ailes", note: "Quatre cadres en bois recouverts de toile. Chacun est un peu vrillé, comme la pale d’un ventilateur." },
    shaft: { name: "Arbre du moulin", note: "Tourne avec les ailes. À l’intérieur du moulin, il entraînerait les machines." },
    tower: { name: "Tour et toit", note: "Tiennent les ailes en haut, face au vent." }
  },
  controls: { angle: { label: "Angle des ailes", presets: { "0": "À plat face au vent", "20": "Habituel", "45": "Poussée maximale", "90": "De profil" } } },
  readouts: { w: "Vent", a: "Angle des ailes", r: "Ailes" },
  speed: { label: "Vent", unit: " sur 30" },
  how: [
    "Le vent souffle droit sur l’avant du moulin. Si les ailes étaient des planches plates face au vent, il ne ferait que pousser le moulin vers l’arrière. Rien ne tournerait.",
    "Alors chaque aile est un peu vrillée. Maintenant le vent la frappe en biais et glisse d’un côté. Quand le vent glisse dans un sens, il pousse l’aile dans l’autre. Les quatre ailes sont vrillées de la même façon, donc toutes sont poussées dans le même sens.",
    "Essaie le curseur. À 0 degré, les ailes sont à plat face au vent et rien ne tourne. À 90 degrés, elles sont de profil et le vent passe sans rien pousser. Entre les deux, elles tournent."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La vitesse suit une règle simple, la plus rapide à 45 degrés. De vraies ailes sont réglées à un angle plus petit, parce qu’une aile déjà en mouvement rencontre le vent autrement.",
  values: {},
  text: "Moulin à vent ordinaire, illustrant la production d’un mouvement circulaire par l’action directe du vent sur des ailes obliques."
});
