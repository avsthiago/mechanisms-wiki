M507.tr(355, {
  title: "Gyroscope",
  lede: "Un lourd disque tourne dans un anneau. Un côté de l’anneau repose sur le haut d’un montant, et rien ne tient l’autre côté. Tant que le disque tourne vite, l’anneau ne tombe pas. Il tourne lentement autour du montant à la place.",
  alt: "Un montant droit sur un pied rond. Un anneau horizontal repose par une cheville coudée sur le haut du montant et s’étend d’un côté. Dans l’anneau, un lourd disque se tient sur la tranche, sur un axe qui traverse l’anneau.",
  parts: {
    ring: { name: "Anneau et cheville", note: "Tient les deux bouts de l’axe. Sa cheville coudée repose sur la pointe du montant et peut basculer ou tourner dans tous les sens." },
    disc: { name: "Disque", note: "Une lourde roue qui tourne sur son axe. Regarde la bande rouge pour voir s’il tourne. Il est dessiné tournant beaucoup plus lentement qu’en vrai." },
    post: { name: "Montant", note: "Reste immobile. Seule sa pointe touche la cheville, donc il tient l’anneau d’un côté et nulle part ailleurs." }
  },
  speed: false,
  controls: { spin: { label: "Disque", options: { fast: "Rapide", slow: "Lent", stop: "Arrêté" } } },
  readouts: { d: "Disque", p: "Autour du montant", t: "Affaissement" },
  how: [
    "Regarde l’anneau. Il n’est tenu que d’un côté, là où sa cheville repose sur le montant. On s’attendrait à ce que l’autre côté tombe. Tant que le disque tourne vite, il reste horizontal et avance doucement autour du montant.",
    "Le poids tire toujours l’anneau vers le bas. Mais un disque qui tourne ne bascule pas dans le sens où on le pousse. Il tourne sur le côté par rapport à la poussée. La traction du poids envoie donc l’anneau autour du montant et non vers le bas. Un disque rapide n’a besoin que d’une lente dérive pour se tenir en l’air.",
    "Essaie Lent. Le disque a moins de rotation, donc l’anneau hoche, s’affaisse et doit tourner plus vite autour du montant. Essaie ensuite Arrêté. Maintenant rien ne le tient, et il tombe et pend contre le montant."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le montant est dessiné plus haut que celui de Brown pour que l’anneau ait la place de pendre, et le bloc sous le pied a été ajouté pour la même raison. Les dimensions et les deux vitesses ont été inventées. Chaque fois que tu choisis une vitesse, l’anneau est relâché de nouveau à l’horizontale. Le mouvement est calculé à partir du seul poids et de la seule rotation du disque. Le poids de l’anneau est omis. Un peu de frottement à la cheville fait disparaître le hochement. Le disque ne ralentit jamais ici, alors qu’un vrai disque le ferait. Le disque est dessiné tournant 60 fois plus lentement qu’en vrai.",
  text: "Le gyroscope ou rotascope, instrument illustrant la tendance des corps en rotation à conserver leur plan de rotation. L’axe du disque métallique, C, est ajusté pour tourner facilement dans des paliers de l’anneau, A. Si le disque est mis en rotation rapide sur son axe, et que le tourillon, F, d’un côté de l’anneau, A, est placé sur le palier au sommet du pilier, G, le disque et l’anneau semblent indifférents à la pesanteur et, au lieu de tomber, se mettent à tourner autour de l’axe vertical."
});
