M507.tr(179, {
  title: "Changement de marche d’une machine simple",
  lede: "L’arbre d’une machine pousse son tiroir d’avant en arrière par une tige à bout entaillé. Soulève la tige, fais glisser le tiroir avec un levier à main, et repose la tige. La machine tourne maintenant dans l’autre sens.",
  alt: "Un arbre avec un disque rond dessus, décentré, dans un anneau. Une longue tige part vers la gauche depuis l’anneau et se termine par une entaille posée sur une cheville d’une tige de tiroir coulissante. Un levier à main vertical à gauche est relié à la tige du tiroir par une courte barre de liaison.",
  parts: {
    disc: { name: "Arbre et disque", note: "Un disque rond monté hors de son centre, appelé excentrique. Il est fou sur l’arbre. Une petite butée de l’arbre le pousse, et le disque peut glisser d’un demi-tour quand l’arbre change de sens." },
    rod: { name: "Barre d’excentrique", note: "Reliée à l’anneau autour du disque. Son bout éloigné a une entaille et une charnière, pour qu’on puisse soulever ce bout loin de la cheville." },
    valve: { name: "Tige de tiroir", note: "Elle va et vient et actionne le tiroir de la machine. Regarde la cheville rouge. L’entaille tombe dessus." },
    lever: { name: "Levier vertical", note: "Il tourne sur une cheville en bas. Une courte barre de liaison le relie à la tige du tiroir. Bouger le levier fait glisser la tige du tiroir." }
  },
  controls: { r: { label: "Barre d’excentrique", options: { down: "Baissée", up: "Levée" } } },
  readouts: { d: "Arbre", v: "Tiroir", r: "Tige" },
  how: [
    "L’arbre fait tourner le disque, et l’anneau autour du disque pousse la longue tige d’avant en arrière. L’entaille au bout de la tige est posée sur la cheville rouge, donc la tige du tiroir bouge avec elle. Le tiroir laisse entrer la vapeur dans la machine.",
    "Pour inverser la machine, soulève la tige. L’entaille quitte la cheville et la tige du tiroir est libre. Le levier à main la fait alors glisser de l’autre côté. L’arbre tourne dans l’autre sens, et le disque fou glisse d’un demi-tour sur lui.",
    "Appuie sur Levée, et regarde le levier osciller et l’arbre changer de sens. Appuie ensuite sur Baissée. L’entaille attend de passer au-dessus de la cheville, puis tombe dessus. Essaie encore pour revenir en arrière."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. L’arbre, le socle, le palier, le guide et la charnière de la tige ont été inventés. La butée qui pousse le disque fou aussi. Les dimensions sont des estimations, et le disque est montré avec une petite excentricité. Sur le dessin, le levier reste en place pendant que la machine marche, mais ici il oscille un peu avec la tige du tiroir.",
  values: { "Down": "Baissée", "Up": "Levée", "Waiting": "Attente", "Rising": "Elle monte", "Dropping": "Elle descend", " rpm": " tr/min" },
  text: "Changement de marche pour une machine simple. En levant la barre d’excentrique, la tige du tiroir est libérée. La machine peut alors être inversée en manœuvrant le levier vertical, après quoi la barre d’excentrique est de nouveau baissée. L’excentrique, dans ce cas, est fou sur l’arbre et entraîné par une saillie de l’arbre agissant sur une saillie presque demi-circulaire sur le côté de l’excentrique, ce qui permet à l’excentrique de tourner d’un demi-tour sur l’arbre quand on inverse les tiroirs."
});
