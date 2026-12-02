M507.tr(252, {
  title: "Deux galets déplacés par des fentes obliques",
  lede: "Deux galets sont côte à côte dans une fente droite. Un cadre à deux fentes inclinées coulisse de haut en bas sous eux. Chaque fente inclinée pousse son galet de côté, donc les deux galets s’écartent et se rapprochent de la même distance.",
  alt: "Une barre horizontale à fente contient deux galets ronds. En dessous, un cadre triangulaire à deux fentes inclinées coulisse de haut en bas. Une cheville de chaque galet glisse dans une fente inclinée.",
  parts: {
    frame: { name: "Cadre coulissant", note: "Un cadre en forme de triangle avec une fente inclinée dans chaque bras. Une tige en dessous coulisse de haut en bas dans un guide." },
    guide: { name: "Fente droite", note: "Une barre fixe avec une fente horizontale. Les chevilles des galets ne peuvent que glisser le long d’elle." },
    roller: { name: "Galets", note: "Regarde ces deux-là. Chacun a une cheville qui traverse à la fois la fente droite et la fente inclinée. La cheville repose au fond de la fente droite, donc le galet roule en se déplaçant." }
  },
  controls: { k: { label: "Inclinaison des fentes", options: { a: "Faible", b: "Comme sur le dessin", c: "Forte" } } },
  speed: { label: "Courses", unit: " par minute" },
  readouts: { f: "Cadre", g: "Galets écartés de" },
  how: [
    "Le cadre se déplace tout droit de haut en bas. Les galets ne peuvent aller qu’à gauche et à droite, parce que leurs chevilles sont dans la fente horizontale. Chaque cheville est aussi dans une fente inclinée du cadre.",
    "Quand le cadre monte, les fentes inclinées se rapprochent l’une de l’autre et écartent les chevilles. Quand le cadre descend, les fentes ramènent les chevilles l’une vers l’autre. Les deux fentes ont la même inclinaison, donc les deux galets font la même distance.",
    "Une fente plus inclinée pousse les galets plus loin pour la même course du cadre. Essaie les trois inclinaisons et regarde de combien les galets s’écartent."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Les fentes inclinées, la tige coulissante et son guide, le support et l’épaisseur des plaques ont été inventés. Les chevilles des galets dépassent derrière le cadre pour que tu les voies dans les fentes. Les galets restent écartés l’un de l’autre à tous les réglages.",
  values: {},
  text: "A et B sont deux galets qui doivent être déplacés de façon égale, en va-et-vient, dans la fente C. On y parvient en déplaçant de haut en bas la pièce D, munie de bras à fentes obliques."
});
