M507.tr(301, {
  title: "Échappement à deux roues, vue de côté",
  lede: "Deux roues dentées sont côte à côte sur le même arbre, vues ici par la tranche. Un poids essaie de les faire tourner. Un demi-disque se balance de part et d’autre entre elles et laisse passer une dent à la fois, d’abord d’une roue, puis de l’autre.",
  alt: "Deux roues minces vues par la tranche, comme deux bandes dressées avec un vide entre elles, reliées par un arbre en haut. En bas, entre les deux bandes, un demi-disque a son côté rond vers le bas et son bord droit vers le haut. Un arbre fin passe en son milieu et se voit par le bout, comme un petit cercle.",
  parts: {
    front: { name: "Roue de droite", note: "L’une des deux roues d’échappement, vue par la tranche. Un poids, qu’on ne voit pas, essaie de faire tourner les deux. Ses dents les plus basses viennent vers toi. Regarde la dent rouge." },
    back: { name: "Roue de gauche", note: "La seconde roue d’échappement, fixée sur le même arbre. Ses dents sont à mi-chemin entre celles de la roue de droite." },
    pallet: { name: "Demi-disque", note: "Un demi-disque fixé sur l’arbre du balancier, entre les deux roues. Sa face plane arrête les dents. Son bord droit du haut bascule comme une balançoire, et les dents glissent dessus. On l’appelle la palette." },
    balance: { name: "Balancier", note: "Un anneau avec des poids, au bout éloigné du long arbre. Il oscille de part et d’autre et fait basculer le demi-disque avec lui. Ici il est dessiné en pâle. Touche-le pour le voir plein." },
    spring: { name: "Ressort de balancier", note: "Un ressort fin enroulé au bout éloigné du long arbre. Il ramène le balancier vers le milieu, et c’est pourquoi le balancier continue d’osciller." }
  },
  controls: { ib: { label: "Poids sur le balancier", presets: { "0.5": "Légers", "1": "Moyens", "2": "Lourds" } } },
  readouts: { beat: "Battements", swing: "Oscillation" },
  how: [
    "Tu regardes le long de l’arbre du balancier. Les dents les plus basses des deux roues viennent droit vers toi, juste au-dessus de l’arbre. Le demi-disque est en travers de leur chemin. Regarde son bord droit du haut basculer comme une balançoire. Quand son extrémité droite est en haut, une dent de la roue de droite heurte la face plane du disque et s’arrête.",
    "Le balancier revient et l’extrémité droite descend. Quand le bord passe sous la dent, la dent avance par-dessus. Le bord est taillé en pente, donc la dent le pousse encore plus bas en glissant. Cette poussée entretient l’oscillation du balancier. Quand la dent est passée, les deux roues sautent en avant jusqu’à ce qu’une dent de la roue de gauche heurte la face plane, car c’est maintenant l’extrémité gauche qui est en haut. À l’oscillation suivante, la même chose arrive à la roue de gauche.",
    "Le balancier et son ressort donnent le rythme. Des poids lourds rendent le balancier lent à tourner, donc les battements sont plus espacés. Essaie Légers, puis Lourds, et compte les battements."
  ],
  note: "Ce modèle est reconstruit d’après les deux dessins de Brown et sa description. Brown montre les roues, l’arbre et le demi-disque. Le balancier, le ressort de balancier et son montant, les montants, le socle, la pente du demi-disque et toutes les dimensions sont inventés. Le balancier, le ressort de balancier et le support sont dessinés en pâle pour que les roues et le demi-disque se voient bien. Le poids qui fait tourner les roues est omis. Le frottement entre une dent à l’arrêt et le disque est omis, et le frottement qui garde l’oscillation régulière est une simple estimation.",
  values: { "a min": "par min" },
  text: "Un échappement d’horloge ou de montre ; le 300 étant une élévation de face, et le 301 une élévation de côté. La palette est actionnée tour à tour par les dents de l’une et de l’autre de deux roues d’échappement."
});
