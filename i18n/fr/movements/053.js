M507.tr(53, {
  title: "Inverseur de marche à double embrayage",
  lede: "Un arbre tourne toujours dans le même sens. Un embrayage coulissant lui permet d’entraîner un second arbre en avant, en arrière, ou pas du tout.",
  alt: "Un engrenage conique sur un arbre vertical engrène avec deux engrenages coniques qui se font face sur un arbre horizontal. Un manchon d’embrayage entre eux glisse vers la gauche ou la droite, poussé par un levier coudé en angle, appelé levier coudé.",
  parts: {
    drive: { name: "Engrenage moteur", note: "Sur l’arbre moteur, qui est debout. Il tourne toujours dans le même sens." },
    loose: { name: "Engrenages fous", note: "Deux engrenages qui se font face et tournent en sens contraires. Ils ne sont pas fixés à l’arbre sur lequel ils sont." },
    clutch: { name: "Double embrayage", note: "Un manchon avec des dents aux deux bouts. Il peut glisser le long de l’arbre, mais il tourne toujours avec lui." },
    out: { name: "Arbre entraîné", note: "L’arbre qui est entraîné. Regarde le disque à son bout pour voir dans quel sens il tourne." },
    lever: { name: "Levier de changement", note: "Il pousse l’embrayage vers la gauche ou vers la droite." }
  },
  controls: { clutch: { label: "Position de l’embrayage", options: { left: "Engrenage de gauche", mid: "Point mort", right: "Engrenage de droite" } } },
  readouts: { in: "Arbre moteur", out: "Arbre entraîné", st: "Embrayage" },
  how: [
    "L’engrenage moteur touche les deux engrenages latéraux à la fois, un à sa gauche et un à sa droite. Cela les fait tourner en sens contraires. Mais ils sont libres sur leur arbre, donc l’arbre lui-même ne tourne pas encore.",
    "L’embrayage est la seule pièce solidaire de l’arbre. Fais-le glisser à gauche et ses dents saisissent l’engrenage de gauche, donc l’arbre tourne avec cet engrenage. Fais-le glisser à droite et il saisit l’autre engrenage, donc l’arbre tourne dans l’autre sens. Au milieu, il n’en saisit aucun, et l’arbre ralentit et s’arrête.",
    "Regarde bien quand tu changes de côté. L’embrayage attend que les creux s’alignent avec ses dents, puis il tombe dedans."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown a dessiné des dents d’embrayage inclinées ; des dents carrées sont employées ici pour que les deux côtés saisissent de la même façon. Le nombre de dents des engrenages, les tailles et le support du levier ont été inventés.",
  values: { "Left gear": "Engrenage de gauche", "Right gear": "Engrenage de droite", "Neutral": "Point mort", "Engaging": "Enclenchement", "Waiting": "Attente" },
  text: "L’arbre vertical est fait pour entraîner l’arbre horizontal dans l’un ou l’autre sens, comme on le désire, au moyen du double embrayage et des engrenages coniques. Les engrenages de l’arbre horizontal sont libres, et sont entraînés en sens contraires par le troisième engrenage ; le double embrayage glisse sur une clavette ou languette fixée sur l’arbre horizontal, qui est ainsi mis en rotation vers la droite ou vers la gauche, selon le côté où il est engagé."
});
