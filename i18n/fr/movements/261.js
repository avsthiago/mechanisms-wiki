M507.tr(261, {
  title: "Poids à descente courte",
  lede: "Un disque qui tourne fait monter et descendre un poids au bout d’un cordon. Le cordon s’enroule aussi sur un tambour du disque. Donc chaque montée est plus longue que chaque descente, et le poids monte un peu à chaque tour.",
  alt: "Un disque tourne sur une console fixée à un mur. Une barre de liaison relie une cheville du disque à un bras qui pivote autour d’un point haut sur le mur. Une poulie au bout du bras porte un cordon. Un bout du cordon pend jusqu’à un poids, l’autre descend jusqu’à un tambour sur le disque.",
  parts: {
    disc: { name: "Disque", note: "Il tourne sur une console fixée au mur. Un bouton de manivelle sur lui entraîne la barre de liaison." },
    link: { name: "Barre de liaison", note: "Elle relie le bouton de manivelle au bras oscillant, donc le bras se balance de haut en bas à chaque tour." },
    arm: { name: "Bras oscillant et poulie", note: "Il pivote en haut du mur et porte la poulie à son extrémité. Le cordon passe sur la poulie." },
    drum: { name: "Tambour", note: "Un petit tambour sur le devant du disque. Il enroule le cordon en tournant. Regarde la bande rouge sur son bord." },
    cord: { name: "Cordon", note: "Attaché au tambour, il passe sur la poulie et descend jusqu’au poids." },
    w: { name: "Poids", note: "Il pend au cordon. Regarde de combien il monte et de combien il descend." }
  },
  controls: { end: { label: "Bout du cordon", options: { drum: "Sur le tambour qui tourne", still: "Fixé et immobile" } } },
  readouts: { u: "Dernière montée", d: "Dernière descente" },
  how: [
    "Fais tourner le disque et la barre de liaison balance le bras de haut en bas. La poulie du bras soulève le cordon et le laisse redescendre. Le poids monte et descend, bien plus loin que la poulie ne bouge.",
    "Quand la poulie monte, elle reprend du cordon des deux côtés à la fois. Donc le poids monte deux fois plus que la poulie. En même temps, le tambour enroule un peu de cordon à chaque tour. Cela s’ajoute à chaque montée et se retire de chaque descente, donc le poids grimpe peu à peu.",
    "Essaie Fixé et immobile : le tambour s’arrête, comme si le cordon était attaché à un clou. La montée et la descente sont alors égales. Puis reviens à Sur le tambour qui tourne et compare les affichages."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Les dimensions, le mur et les consoles ont été inventés. Fixé et immobile arrête le tambour, ce qui revient à l’idée de Brown d’attacher le cordon à un point fixe. Avec le cordon enroulé sur le tambour, le poids atteindrait vite la poulie, donc le modèle fait tourner le disque en arrière quand il s’en approche. Les descentes sont alors plus longues que les montées jusqu’à ce que le poids soit de nouveau bas.",
  values: {},
  text: "Un mouvement combiné, dans lequel le poids W se meut verticalement d’un mouvement alternatif ; la course descendante étant plus courte que la course ascendante. B est un disque tournant, portant un tambour qui enroule autour de lui le cordon D. Un bras C est articulé au disque et au bras supérieur A, de sorte que, lorsque le disque tourne, le bras A monte et descend en oscillant sur le point G. Ce bras porte avec lui la poulie E. Supposons que nous détachions le cordon du tambour et que nous l’attachions à un point fixe, puis que nous fassions monter et descendre le bras A : le poids W se déplacera de la même distance, et en plus du mouvement que lui donne le cordon, c’est-à-dire que le mouvement sera doublé. Attachons maintenant le cordon au tambour et faisons tourner le disque B : le poids se mouvra verticalement d’un mouvement alternatif, dans lequel la course descendante sera plus courte que la course ascendante, parce que le tambour reprend continuellement du cordon."
});
