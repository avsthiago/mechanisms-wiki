M507.tr(380, {
  title: "Perceuse à étau avec vis d’avance creuse",
  lede: "Un bâti en forme de C tient une perceuse à main au-dessus d’une plaque. L’arbre du foret passe tout droit au milieu d’une vis creuse. Tourner la vis pousse le foret vers le bas dans la pièce.",
  alt: "Un bâti métallique en forme de C. Une manivelle en haut fait tourner un arbre de foret qui descend à travers une vis dans le bras du haut. Une poignée à ailettes est placée sur la vis. Le foret pointe vers le bas, vers une plaque posée sur le bras du bas.",
  parts: {
    frame: { name: "Bâti en C", note: "Il tient la vis en haut et la pièce en bas. La plaque repose sur le bras du bas." },
    drill: { name: "Manivelle et foret", note: "La manivelle fait tourner l’arbre du foret, qui descend au milieu de la vis. Regarde la bande rouge sur la collerette pour le voir tourner." },
    screw: { name: "Vis d’avance", note: "Une vis creuse dans le bras du haut. À chaque tour, elle descend un peu et pousse le foret avec elle." },
    plate: { name: "Plaque", note: "La pièce à percer. Un point sombre dessus montre le trou en cours de perçage." }
  },
  controls: { feed: { label: "Force de morsure du foret", options: { "0.5": "Légère", "1": "Moyenne", "2": "Forte" } } },
  speed: { label: "Vitesse de la manivelle" },
  readouts: { d: "Manivelle", s: "Vis d’avance", h: "Profondeur du trou" },
  how: [
    "Tourne la manivelle et l’arbre du foret tourne. En même temps, la poignée à ailettes tourne lentement. La poignée fait tourner la vis, et la vis descend à travers le bras du haut. Le foret s’enfonce avec elle jusqu’à ce qu’il morde dans la plaque.",
    "L’arbre passe au milieu de la vis, donc le foret et la vis sont sur une même ligne. La force de poussée descend droit le long de l’arbre et ne plie pas le bâti. La vis tourne dans le bâti et l’arbre tourne dans la vis, donc les deux tournent à des vitesses différentes. Quand le trou est percé, la vis recule et une nouvelle plaque est mise en place.",
    "Essaie Légère, Moyenne et Forte. Une forte morsure fait tourner la vis plus vite pour chaque tour de manivelle, donc le trou devient plus profond plus tôt."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le filet, la collerette et le foret sont dessinés simplement, et toutes les dimensions ont été inventées. En vrai, une personne tourne à la main la manivelle et la poignée. Ici, la poignée tourne toute seule à la bonne vitesse pour suivre la manivelle. La plaque reste immobile sur le bras du bas et est remplacée quand le trou est percé.",
  values: {},
  text: "Perceuses portatives à étau. Dans 379, la vis d’avance est en face du foret, et dans 380 la broche du foret passe par le centre de la vis d’avance."
});
