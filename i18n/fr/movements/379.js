M507.tr(379, {
  title: "Perceuse à étau",
  lede: "Un bâti en forme de C tient une perceuse à main au-dessus d’une plaque. Une manivelle fait tourner le foret, et une vis en dessous pousse la plaque vers le haut contre lui. Elle perce un trou là où il n’y a pas de place pour une perceuse à colonne.",
  alt: "Un bâti métallique en forme de C. En haut, une manivelle fait tourner un foret qui pointe vers le bas. Dessous, une plaque repose sur le bout d’une vis qui descend à travers le bras du bas jusqu’à une poignée à ailettes. Le foret perce un trou dans la plaque.",
  parts: {
    frame: { name: "Bâti en C", note: "Il tient le foret en haut et la vis en bas. La pièce se place dans l’espace entre eux." },
    drill: { name: "Manivelle et foret", note: "La manivelle fait tourner le foret. Regarde la bande rouge sur le foret pour le voir tourner." },
    screw: { name: "Vis d’avance", note: "Elle tourne dans le bras du bas et monte un peu à chaque tour. Elle soulève la plaque contre le foret." },
    plate: { name: "Plaque", note: "La pièce à percer. Un point sombre dessus montre le trou en cours de perçage." }
  },
  controls: { feed: { label: "Force de morsure du foret", options: { "0.5": "Légère", "1": "Moyenne", "2": "Forte" } } },
  speed: { label: "Vitesse de la manivelle" },
  readouts: { d: "Manivelle", s: "Vis d’avance", h: "Profondeur du trou" },
  how: [
    "Tourne la manivelle et le foret tourne. La vis du bas tourne lentement et soulève la plaque. Quand la plaque touche le foret qui tourne, le foret commence à percer un trou.",
    "C’est la vis qui pousse. Un tour de vis déplace la plaque d’une petite distance fixe, donc le foret entre du même petit pas à chaque fois. C’est pourquoi la perceuse peut appuyer très fort sans déraper. Quand le trou est percé, la vis recule et une nouvelle plaque est serrée.",
    "Essaie Légère, Moyenne et Forte. Une forte morsure veut dire que la vis tourne plus vite pour chaque tour de manivelle, donc le trou devient plus profond plus tôt."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le bâti, la plaque, le filet et le foret sont dessinés simplement, et toutes les dimensions ont été inventées. En vrai, une personne tourne à la main la manivelle et la vis. Ici, la vis tourne toute seule à la bonne vitesse pour suivre la manivelle. La plaque reste immobile au bout de la vis et est remplacée quand le trou est percé.",
  values: {},
  text: "Perceuses portatives à étau. Dans 379, la vis d’avance est en face du foret, et dans 380 la broche du foret passe par le centre de la vis d’avance."
});
