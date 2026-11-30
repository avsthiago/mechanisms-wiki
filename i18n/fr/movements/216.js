M507.tr(216, {
  title: "Roues à denture partielle, intérieure et extérieure",
  lede: "Une grande couronne avec des dents à l’intérieur et une roue intérieure avec des dents à l’extérieur sont fixées ensemble et tournent régulièrement. Elles entraînent à tour de rôle une petite roue. La petite roue va lentement dans un sens, puis vite en sens inverse.",
  alt: "Une grande couronne droite avec des dents à l’intérieur de sa moitié supérieure. Au milieu, une roue intérieure avec des dents sur sa moitié inférieure seulement. Une petite roue sous le milieu s’engrène avec la roue intérieure et, à son tour, avec la couronne. Une manivelle fait tourner ensemble la couronne et la roue intérieure.",
  parts: {
    ring: { name: "Couronne dentée", note: "Une grande couronne avec des dents à l’intérieur de la moitié seulement de son bord. Elle est fixée à la roue intérieure, et la manivelle fait tourner les deux ensemble." },
    wheel: { name: "Roue intérieure", note: "Une roue avec des dents sur la moitié seulement de son bord. Elle est au milieu de la couronne et tourne avec elle." },
    pinion: { name: "Pignon", note: "La petite roue entraînée, d’abord par la roue intérieure, puis par la couronne. Regarde sa bande rouge changer de sens." },
    crank: { name: "Manivelle", note: "La poignée qui fait tourner la couronne et la roue intérieure. Dans une vraie machine, un moteur ferait ce travail." }
  },
  controls: { teeth: { label: "Dents", options: { half: "Moitié-moitié", equal: "Même nombre" } } },
  readouts: { out: "Pignon", turns: "Déplacé" },
  how: [
    "Tourne la manivelle et la couronne et la roue intérieure tournent ensemble. Le pignon est placé entre elles. À chaque instant, une seule des deux a des dents au niveau du pignon. Quand les dents de la roue intérieure l’atteignent, le pignon tourne lentement dans le sens opposé à celui de la roue intérieure.",
    "Quand les dents de la couronne arrivent, le pignon tourne dans le même sens que la couronne, et beaucoup plus vite. Ses dents sont loin du centre, donc elles vont vite et font tourner le pignon rapidement. Le pignon va lentement dans un sens, puis vite dans l’autre.",
    "Avec Moitié-moitié, comme Brown l’a dessiné, la couronne fait passer plus de dents que la roue intérieure. Le pignon recule donc plus qu’il n’avance, et il avance peu à peu dans un sens. Essaie Même nombre et regarde l’indicateur Déplacé revenir à zéro à chaque fois."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La manivelle, le disque derrière la couronne, la plaque, le montant qui porte le pignon, les dimensions et le nombre de dents ont été inventés. Les dents aux deux bouts des deux parties dentées sont réduites à des moignons. Sans cela, le pignon les heurterait en changeant de sens. Le choix Même nombre a été ajouté : il donne moins de dents à la couronne et plus à la roue intérieure, donc le pignon va et vient au lieu d’avancer peu à peu.",
  values: { " turns": " tours" },
  text: "Les roues dentées mutilées, extérieure et intérieure, s’engrènent alternativement dans le pignon et donnent un mouvement lent vers l’avant et rapide en sens inverse."
});
