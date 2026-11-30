M507.tr(76, {
  title: "Taquet compte-tours",
  lede: "Une cheville sur une grande roue donne un coup à un levier à chaque tour. Le levier soulève un doigt articulé, qui fait avancer une roue dentée d’une dent. Ainsi la roue dentée compte les tours de la grande roue.",
  alt: "Une roue dentée à gauche. À sa droite, un levier horizontal tourne sur une cheville fixe, avec un doigt articulé à son extrémité gauche glissé sous les dents. Derrière, une partie d’une grande roue porte une cheville qui retombe sur l’extrémité droite du levier. Un second doigt en haut à gauche repose dans les dents.",
  parts: {
    big: { name: "Grande roue", note: "La roue dont on compte les tours. La cheville de sa face frappe le levier une fois par tour." },
    wheel: { name: "Roue à rochet", note: "Une roue à dents inclinées, appelée rochet. Elle avance d’une dent à chaque tour de la grande roue. Regarde la dent rouge." },
    finger: { name: "Cliquet articulé", note: "Un doigt, appelé cliquet, articulé à l’extrémité du levier. En montant, il soulève une dent. En descendant, il se replie et glisse sur les dents." },
    lever: { name: "Levier", note: "Il tourne sur une cheville fixe, et s’appelle un taquet. La cheville pousse son extrémité droite vers le bas, donc son extrémité gauche monte." },
    click: { name: "Cliquet d’arrêt", note: "Un doigt sur une cheville fixe, appelé cliquet d’arrêt. Il laisse la roue compteuse tourner vers l’avant et l’empêche de reculer." }
  },
  controls: { studs: { label: "Chevilles sur la grande roue", options: { "1": "1 cheville", "2": "2 chevilles" } } },
  speed: { label: "Grande roue", unit: " tr/min" },
  readouts: { turns: "Grande roue", teeth: "Roue à rochet" },
  how: [
    "La grande roue tourne lentement. Une fois par tour, sa cheville retombe sur l’extrémité droite du levier et la pousse vers le bas. Le levier tourne sur sa cheville, donc son extrémité gauche monte.",
    "Le doigt articulé à l’extrémité gauche s’accroche sous une dent et la soulève, donc la roue compteuse tourne un peu. Puis la cheville glisse hors de l’extrémité du levier. L’extrémité gauche, plus lourde, retombe par son propre poids. En descendant, le doigt se replie sur la dent suivante et passe dessous. Pendant ce temps, le cliquet d’arrêt tient la roue compteuse immobile.",
    "Compte les tours de la grande roue et les dents de la roue compteuse. Ils restent égaux. Essaie 2 chevilles. Maintenant la roue avance de deux dents à chaque tour."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le levier est dessiné comme une seule barre droite au lieu de celui, façonné, de Brown, et la grande roue est montrée entière mais plus petite. Les plaques, le montant, la cheville d’arrêt sous le levier, les tailles et le nombre de dents ont été inventés. Le levier tombe librement, sans rebond.",
  values: { " turn": " tour", " turns": " tours", " tooth": " dent", " teeth": " dents" },
  text: "Voici un autre dispositif pour enregistrer ou compter les révolutions. Un taquet, B, soutenu sur le pivot fixe, C, est frappé à chaque révolution de la grande roue (représentée en partie) par une cheville, D, fixée à ladite roue. Cela fait soulever l’extrémité du taquet voisine de la roue à rochet, A, et fait tourner la roue de la distance d’une dent. Le taquet revient par son propre poids à sa position initiale après le passage de la cheville D, son extrémité étant articulée pour lui permettre de passer sur les dents de la roue à rochet."
});
