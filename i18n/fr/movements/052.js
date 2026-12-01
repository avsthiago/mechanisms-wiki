M507.tr(52, {
  title: "Embrayage à chevilles",
  lede: "Deux disques se font face sur deux arbres. L’un a deux chevilles qui dépassent, l’autre a deux trous. Pousse-les l’un contre l’autre et les chevilles tombent dans les trous, donc les deux arbres tournent d’un bloc.",
  alt: "Un disque avec deux courtes chevilles sur sa face, fixé à un arbre qui tourne. Un second disque avec deux trous glisse le long d’un autre arbre, poussé par un levier coudé en dessous. Un accouplement est placé au bout éloigné.",
  parts: {
    drive: { name: "Disque à chevilles", note: "Fixé à l’arbre moteur, qui ne s’arrête jamais. Deux courtes chevilles dépassent de sa face." },
    clutch: { name: "Disque coulissant", note: "Il a deux trous qui correspondent aux chevilles. Il glisse le long de l’arbre entraîné sur une longue clavette, appelée languette, donc il tourne toujours avec cet arbre." },
    out: { name: "Arbre entraîné", note: "Il démarre et s’arrête avec le disque coulissant. Son bout tourne librement dans un trou du disque à chevilles. Regarde la bande sombre." },
    lever: { name: "Levier", note: "Il pousse le disque coulissant contre le disque à chevilles ou l’en éloigne. Une bague dans une gorge laisse le disque tourner pendant que le levier le tient." }
  },
  controls: { clutch: { label: "Embrayage", options: { in: "Enclenché", out: "Débrayé" } } },
  readouts: { in: "Arbre moteur", out: "Arbre entraîné" },
  how: [
    "Le disque à chevilles tourne tout le temps. Le disque coulissant est un peu à l’écart, donc l’arbre entraîné reste immobile. Rien ne se touche.",
    "Pousse le disque coulissant et il rencontre les bouts des chevilles. Il doit attendre que ses trous arrivent devant les chevilles. Alors les chevilles s’enfoncent et les deux disques sont bloqués. L’arbre entraîné passe d’un coup à la même vitesse.",
    "Essaie Enclenché et compte combien de temps le disque attend. Avec seulement deux chevilles, il peut attendre jusqu’à un demi-tour. Puis essaie Débrayé et regarde l’arbre ralentir."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Les tailles, les supports et la poignée du levier ont été inventés. Brown ne montre pas où les deux arbres se rejoignent ; ici le bout de l’arbre entraîné tourne dans un trou du disque à chevilles. L’accouplement au bout droit de l’arbre entraîné est copié du dessin ; il relierait l’arbre au suivant.",
  values: {},
  text: "Une autre sorte de manchon d’embrayage. Le disque de droite a deux trous, correspondant aux chevilles fixées dans l’autre disque ; et, quand il est pressé contre lui, les chevilles entrent dans les trous, et les deux disques tournent ensemble."
});
