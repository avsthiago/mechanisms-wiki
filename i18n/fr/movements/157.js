M507.tr(157, {
  title: "Levier coudé et bielle",
  lede: "Un disque qui tourne tire une tige, et la tige balance un levier plié en coin, appelé levier coudé. L’autre bras du levier coudé pousse une deuxième tige de haut en bas. Ainsi un mouvement de rotation devient un va-et-vient en ligne droite, à un endroit bien éloigné du disque.",
  alt: "Un grand disque à gauche avec une cheville près de son bord. Une longue tige mince va de la cheville au haut d’un levier coudé à droite. Son autre bras atteint, sur le côté, une tige qui pend à travers un guide.",
  parts: {
    disc: { name: "Disque", note: "Une roue plate sur un arbre. Elle tourne régulièrement et entraîne tout le reste." },
    pin: { name: "Chevilles", note: "Des chevilles rondes qui relient les pièces. Regarde celle du disque. Elle décrit un cercle." },
    link: { name: "Bielle", note: "Une longue barre de la cheville du disque au haut du levier. Un bout tourne en rond, donc la barre oscille en poussant et en tirant." },
    lever: { name: "Levier coudé", note: "Un levier à deux bras formant un coin. Il tourne sur une cheville fixe à son coin et se balance d’avant en arrière." },
    rod: { name: "Tige coulissante", note: "Une tige qui pend au bout du bras du bas du levier. Un guide fixe ne la laisse aller que de haut en bas." }
  },
  controls: { r: { label: "Cheville sur le disque", options: { 40: "Près du centre", 55: "Milieu", 70: "Loin" } } },
  readouts: { rod: "Tige", lev: "Levier", disc: "Disque" },
  how: [
    "La cheville du disque décrit un cercle. Elle tire et pousse la longue tige. La tige balance le haut du levier, donc le levier oscille d’avant en arrière sur sa cheville fixe.",
    "Le bras du bas du levier monte et descend avec lui. Il entraîne la tige coulissante, et le guide la fait aller en ligne droite. Un tour du disque donne une montée et une descente.",
    "Déplace la cheville du disque. Essaie Près du centre, puis Loin, et regarde l’affichage de la tige. Une cheville plus loin du centre fait osciller le levier plus loin, donc la tige coulissante va plus loin."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le levier coudé est un peu décalé vers la droite par rapport au dessin de Brown. Sinon la bielle se bloquerait quand la cheville passe tout près du levier. L’arbre, les montants, le socle et le guide ont été inventés. Le bras du bas se termine par une cheville qui glisse dans une fente de la tête de la tige, parce que le bout du bras décrit un petit arc. Les positions de la cheville sur le disque ont été ajoutées pour comparer.",
  values: {},
  text: "Une modification du mouvement décrit en dernier ; une bielle est substituée à la fente du levier coudé."
});
