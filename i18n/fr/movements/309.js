M507.tr(309, {
  title: "Échappement à gravité de Mudge",
  lede: "Un poids essaie de faire tourner la roue dentée. Deux bras lestés, appelés palettes, l’arrêtent tour à tour. La roue soulève un peu chaque bras, puis le bras pousse le pendule de son propre poids en retombant. La roue ne touche jamais le pendule, donc chaque poussée est la même.",
  alt: "Une roue de trente dents pointues. Au-dessus, deux bras descendent en pente vers la gauche et vers la droite, depuis deux chevilles placées côte à côte, comme un toit au-dessus de la roue. Chaque bras porte une boule lestée sur une courte tige et a dessous un petit bloc à encoche qui repose sur les dents. De chaque cheville, une longue queue mince pend en travers de la roue jusqu’à une cheville près du bas. Un pendule pend au milieu, avec une courte barre en travers entre les deux chevilles des queues.",
  parts: {
    wheel: { name: "Roue d’échappement", note: "Un poids, qu’on ne voit pas, essaie sans cesse de la faire tourner dans le sens des aiguilles d’une montre. Ses dents soulèvent les palettes, puis sont arrêtées par elles. Regarde la dent rouge." },
    pallets: { name: "Palettes", note: "Deux bras, chacun tournant sur sa propre cheville. Sous chaque bras, il y a une pente qui finit par un crochet. Une longue queue pend de chacun jusqu’à une cheville à côté du pendule." },
    weights: { name: "Poids", note: "Une boule sur chaque bras de palette. Son poids tire le bras vers le bas, vers la roue, et c’est cela qui pousse le pendule." },
    pend: { name: "Pendule", note: "Il oscille entre les deux chevilles des queues. Il soulève chaque palette hors de sa dent, et il est repoussé par le poids de la palette." }
  },
  controls: { drive: { label: "Force du poids sur la roue", presets: { "0.5": "Faible", "1": "Moyenne", "2": "Forte" } } },
  readouts: { beat: "Battements", swing: "Oscillation", jump: "Durée du pas" },
  how: [
    "Chaque palette est un bras avec une boule lestée, qui tourne sur sa propre cheville en haut. Sous le bras, il y a une face en pente qui finit par un petit crochet. Une dent de la roue glisse le long de la pente et soulève le bras. Puis la dent heurte le crochet, et la roue s’arrête.",
    "Une longue queue pend de chaque palette jusqu’à une cheville à côté du pendule. Le pendule s’écarte, rencontre la cheville et soulève encore un peu le bras. Le crochet se dégage de la dent. La roue saute en avant et soulève l’autre bras. Puis le pendule revient et le premier bras retombe avec lui. Aucune dent ne le retient plus, donc il tombe plus bas qu’il n’avait été porté. Cette chute en plus est la poussée qui entretient l’oscillation du pendule.",
    "La poussée vient du poids de la palette, pas de la roue. Essaie Faible, puis Forte. La roue saute plus vite, mais le pendule oscille aussi loin qu’avant. Une horloge de ce genre garde bien l’heure même quand la traction sur sa roue change."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne dessine pas le pendule, donc la tige, la barre en travers qui rencontre les deux chevilles des queues, et la lentille sont inventées. Les queues pendent plus rapprochées que dans le dessin. La forme exacte des pentes et des crochets, la plaque du fond, les chevilles de repos, le socle et toutes les dimensions sont inventés. Le poids qui fait tourner la roue est omis. Rien ne frotte dans ce modèle. Seul l’air ralentit le pendule et la roue.",
  values: { " a min": " par min" },
  keep: ["Mudge"],
  text: "Échappement à gravité de Mudge. Les palettes A, B, au lieu d’être sur un seul arbre, sont sur deux, comme on le voit en C. Le pendule joue entre les chevilles de la fourche P, Q, et soulève ainsi l’une des palettes lestées hors de la roue à chaque vibration. Quand le pendule revient, la palette retombe avec lui, et le poids de la palette donne l’impulsion."
});
