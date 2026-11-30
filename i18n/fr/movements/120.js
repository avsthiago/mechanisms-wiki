M507.tr(120, {
  title: "Mâchoires dentées",
  lede: "Deux mâchoires courbes oscillent sur une même cheville, comme des tenailles. Chaque mâchoire est mue par un bras denté, et un petit arbre fait tourner les deux bras. Tourner un peu l’arbre ferme les mâchoires sur ce qui se trouve entre elles, et elles serrent très fort.",
  alt: "Deux mâchoires courbes s’ouvrent vers le haut comme un C, reliées par une cheville ronde. Sous la cheville, un petit bras denté et un bord courbe denté se font face. Un arbre avec deux petits engrenages se trouve entre eux, un engrenage touchant chacun. Des marques rouges montrent les bouts des mâchoires.",
  parts: {
    drive: { name: "Arbre et pignons", note: "Un arbre porte deux petits engrenages, appelés pignons. Un pignon touche chaque bras denté, donc un tour de l’arbre fait bouger les deux." },
    driven: { name: "Mâchoire à dents extérieures", note: "La mâchoire de gauche. Son bras a des dents sur le bord extérieur, et le pignon du haut les pousse. Regarde le bout rouge." },
    out: { name: "Mâchoire à dents intérieures", note: "La mâchoire de droite. Son bras est un bord courbe avec des dents sur le bord intérieur, et le pignon du bas les pousse." }
  },
  controls: { work: { label: "Entre les mâchoires", options: { none: "Rien", rod: "Tige mince", bar: "Barre épaisse" } } },
  readouts: { turns: "Arbre", gap: "Écart des mâchoires" },
  values: { " turns": " tours" },
  how: [
    "L’arbre fait tourner les deux pignons. Le pignon du haut pousse le bras à dents extérieures dans un sens. Le pignon du bas pousse le bord à dents intérieures dans l’autre sens. Donc les deux mâchoires oscillent l’une vers l’autre.",
    "Les pignons sont petits et les bras sont grands, donc l’arbre tourne environ quatre fois pour chaque tour d’une mâchoire. Chaque mâchoire bouge lentement mais pousse avec environ quatre fois la force qui fait tourner l’arbre. C’est pourquoi les mâchoires serrent si fort.",
    "Essaie Rien, puis Tige mince, puis Barre épaisse. Les mâchoires s’arrêtent quand elles la touchent, et l’arbre s’arrête avec elles. Regarde l’écart et les tours de l’arbre."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown montre les deux mâchoires, les deux bras dentés et l’arbre. La cheville, la plaque, les dimensions et le nombre de dents sont inventés. Les deux bras sont placés l’un derrière l’autre pour ne pas se toucher. L’arbre oscille d’avant en arrière, parce que les bras n’ont qu’une courte rangée de dents. La tige et la barre ont été ajoutées pour montrer les mâchoires qui serrent.",
  text: "Chaque mâchoire est fixée à l’un des deux segments, dont l’un a des dents à l’extérieur et l’autre des dents à l’intérieur. En faisant tourner l’arbre qui porte les deux pignons, dont l’un engrène avec l’un et l’autre avec l’autre segment, les mâchoires sont rapprochées avec une grande force."
});
