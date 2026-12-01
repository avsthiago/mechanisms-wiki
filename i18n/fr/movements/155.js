M507.tr(155, {
  title: "Cliquet sur un levier coudé",
  lede: "Une tige monte et descend, et une roue à rochet tourne par petits pas. Un levier plié en coin, appelé levier coudé, se balance d’avant en arrière et porte un cliquet qui pousse les dents. Mets le cliquet de l’autre côté et la roue tourne dans l’autre sens.",
  alt: "Une grande roue à rochet aux dents carrées. Un levier coudé tourne sur le centre de la roue. Une tige descend d’en haut jusqu’au bout de son bras de droite. Un cliquet pend au bras du haut et repose dans un creux entre deux dents.",
  parts: {
    rod: { name: "Manivelle et bielle", note: "Une petite manivelle en haut fait monter et descendre la tige. La tige balance le levier coudé." },
    lever: { name: "Levier coudé", note: "Un levier plié en coin, qui tourne librement sur l’arbre de la roue. La tige tire un bras et l’autre bras porte le cliquet." },
    cog: { name: "Roue à rochet", note: "La roue qui est entraînée. Ses dents sont les mêmes des deux côtés. Regarde la marque rouge pour voir dans quel sens elle va." },
    click: { name: "Cliquet", note: "Un petit bras suspendu au levier, appelé cliquet. Il pousse une dent sur un balancement et glisse sur les dents sur l’autre." }
  },
  controls: { dir: { label: "Cliquet du côté", options: { fwd: "Droit", back: "Gauche" } } },
  speed: { label: "Vitesse de la manivelle", unit: " tr/min" },
  readouts: { rod: "Tige", cog: "Roue" },
  how: [
    "La manivelle du haut fait monter et descendre la tige. La tige tire le bout du levier coudé, donc le levier se balance un peu d’un côté, puis revient. Le cliquet pend à l’autre bras du levier et se balance avec lui.",
    "Sur un balancement, le cliquet accroche le côté d’une dent et pousse la roue. Sur l’autre balancement, il glisse sur l’autre côté de la dent et tombe dans le creux suivant. La roue reste immobile pendant ce temps, donc elle avance par pas.",
    "Pour faire tourner la roue dans l’autre sens, mets le cliquet de l’autre côté. Il accroche alors l’autre côté des dents. Essaie Droit, puis Gauche, et regarde la marque rouge. Les raboteuses s’en servent pour faire avancer la pièce petit à petit."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown montre la tige coupée en haut, donc une petite manivelle a été ajoutée pour la faire bouger. La plaque, le socle, les chevilles, les dimensions et le nombre de dents ont été inventés. La forme du cliquet a aussi été inventée : une courte barre avec un doigt qui pointe vers le centre de la roue. Le côté du doigt tourné vers la cheville est en pente, pour glisser sur les dents. Quand le cliquet passe de l’autre côté, la machine attend.",
  values: { " tooth": " dent", " teeth": " dents" },
  text: "Mouvement rectiligne alternatif transformé en mouvement circulaire intermittent au moyen du cliquet fixé au levier coudé et agissant sur la roue dentée. Le mouvement est donné à la roue dans l’un ou l’autre sens selon le côté où travaille le cliquet. On s’en sert pour donner le mouvement d’avance aux raboteuses et à d’autres outils."
});
